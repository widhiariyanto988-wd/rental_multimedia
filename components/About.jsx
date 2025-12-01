'use client';

import { useEffect, useRef, useState } from 'react';
import { stats } from '@/lib/data';

export default function About() {
  const [countersAnimated, setCountersAnimated] = useState(false);
  const [counterValues, setCounterValues] = useState({ 0: 0, 1: 0, 2: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersAnimated) {
            setCountersAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [countersAnimated]);

  const animateCounters = () => {
    // Animate 500+
    let count1 = 0;
    const interval1 = setInterval(() => {
      count1 += 10;
      if (count1 >= 500) {
        count1 = 500;
        clearInterval(interval1);
      }
      setCounterValues(prev => ({ ...prev, 0: count1 }));
    }, 20);

    // Animate 5+
    let count2 = 0;
    const interval2 = setInterval(() => {
      count2 += 1;
      if (count2 >= 5) {
        count2 = 5;
        clearInterval(interval2);
      }
      setCounterValues(prev => ({ ...prev, 1: count2 }));
    }, 200);

    // Animate 100%
    let count3 = 0;
    const interval3 = setInterval(() => {
      count3 += 2;
      if (count3 >= 100) {
        count3 = 100;
        clearInterval(interval3);
      }
      setCounterValues(prev => ({ ...prev, 2: count3 }));
    }, 20);
  };

  const formatValue = (index, value) => {
    if (index === 0) return `${value}+`;
    if (index === 1) return `${value}+`;
    if (index === 2) return `${value}%`;
    return value;
  };

  return (
    <section className="tentang" id="tentang" ref={sectionRef}>
      <div className="container">
        <div className="tentang-content">
          <div className="section-header">
            <h2>Tentang Voawsh Asia</h2>
            <p>Partner terpercaya untuk kebutuhan multimedia Anda</p>
          </div>
          <p className="tentang-text">
            Voawsh Asia adalah penyedia layanan rental multimedia profesional yang telah berpengalaman melayani berbagai acara dari skala kecil hingga besar. Kami menyediakan peralatan berkualitas tinggi dengan dukungan teknisi berpengalaman untuk memastikan acara Anda berjalan sempurna.
          </p>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number" data-target={stat.value}>
                  {formatValue(index, counterValues[index])}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
