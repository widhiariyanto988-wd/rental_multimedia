import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// Read messages from file
function readMessages() {
  ensureDataDir();
  
  if (!fs.existsSync(MESSAGES_FILE)) {
    return [];
  }
  
  try {
    const data = fs.readFileSync(MESSAGES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading messages:', error);
    return [];
  }
}

// Write messages to file
function writeMessages(messages) {
  ensureDataDir();
  
  try {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing messages:', error);
    return false;
  }
}

// Sanitize input
function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .trim();
}

// Validate email
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Get client IP
function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIp) {
    return realIp;
  }
  
  return 'unknown';
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Semua field harus diisi' },
        { status: 400 }
      );
    }
    
    // Sanitize inputs
    const name = sanitizeInput(body.name);
    const email = sanitizeInput(body.email);
    const message = sanitizeInput(body.message);
    
    // Validate name length
    if (name.length < 3) {
      return NextResponse.json(
        { error: 'Nama harus minimal 3 karakter' },
        { status: 400 }
      );
    }
    
    // Validate email format
    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid' },
        { status: 400 }
      );
    }
    
    // Validate message length
    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Pesan harus minimal 10 karakter' },
        { status: 400 }
      );
    }
    
    // Create message object
    const newMessage = {
      id: generateId(),
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
      ip: getClientIp(request)
    };
    
    // Read existing messages
    const messages = readMessages();
    
    // Add new message
    messages.push(newMessage);
    
    // Save to file
    const saved = writeMessages(messages);
    
    if (!saved) {
      return NextResponse.json(
        { error: 'Gagal menyimpan pesan. Silakan coba lagi.' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Pesan berhasil dikirim',
        data: newMessage
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Error processing message:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to retrieve messages (for admin purposes)
export async function GET() {
  try {
    const messages = readMessages();
    return NextResponse.json({ messages }, { status: 200 });
  } catch (error) {
    console.error('Error retrieving messages:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil pesan' },
      { status: 500 }
    );
  }
}
