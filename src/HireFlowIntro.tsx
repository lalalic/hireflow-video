// HireFlow Product Intro Video — 30 seconds
import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  spring,
  Sequence,
} from 'remotion';

// Color palette matching HireFlow app
const COLORS = {
  bg: '#0A0F1C',
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  accent: '#F59E0B',
  green: '#10B981',
  pink: '#EC4899',
  text: '#FAFAFA',
  textSub: '#A1A1AA',
};

// Scene 1: Logo + Tagline (0-3s, frames 0-90)
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { mass: 0.5, damping: 12 } });
  const taglineOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });
  const taglineY = interpolate(frame, [30, 50], [20, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ transform: `scale(${logoScale})`, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 80, height: 80, borderRadius: 20,
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 40, fontWeight: 'bold', color: 'white',
        }}>
          H
        </div>
        <span style={{ fontSize: 56, fontWeight: 'bold', color: COLORS.text }}>HireFlow</span>
      </div>
      <div style={{
        opacity: taglineOpacity,
        transform: `translateY(${taglineY}px)`,
        marginTop: 24,
        fontSize: 28,
        color: COLORS.textSub,
      }}>
        AI智能招聘助手
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Problem Statement (3-7s, frames 90-210)
const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  const problems = [
    { icon: '📋', text: '筛选100份简历要3天？', delay: 0 },
    { icon: '💸', text: '招一个人成本¥30,000+？', delay: 15 },
    { icon: '⏰', text: '平均招聘周期42天？', delay: 30 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, fontSize: 36, fontWeight: 'bold', color: COLORS.text, marginBottom: 40 }}>
        招聘太难了？
      </div>
      {problems.map((p, i) => {
        const itemOpacity = interpolate(frame, [20 + p.delay, 35 + p.delay], [0, 1], { extrapolateRight: 'clamp' });
        const itemX = interpolate(frame, [20 + p.delay, 35 + p.delay], [-30, 0], { extrapolateRight: 'clamp' });
        return (
          <div key={i} style={{
            opacity: itemOpacity,
            transform: `translateX(${itemX}px)`,
            fontSize: 26,
            color: COLORS.textSub,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}>
            <span style={{ fontSize: 32 }}>{p.icon}</span> {p.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Scene 3: Solution (7-12s, frames 210-360)
const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { icon: '🤖', title: 'AI候选人评分', desc: '0-100分精准匹配', color: COLORS.primary },
    { icon: '✉️', title: '智能外联消息', desc: '个性化自动生成', color: COLORS.secondary },
    { icon: '🎯', title: 'AI面试问题', desc: '针对性自动推荐', color: COLORS.pink },
    { icon: '🔒', title: '数据本地存储', desc: '100%隐私安全', color: COLORS.green },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ fontSize: 32, fontWeight: 'bold', color: COLORS.text, marginBottom: 40 }}>
        HireFlow 让招聘<span style={{ color: COLORS.primary }}>简单10倍</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center', maxWidth: 700 }}>
        {features.map((f, i) => {
          const scale = spring({ frame: frame - i * 8, fps, config: { mass: 0.4, damping: 10 } });
          return (
            <div key={i} style={{
              transform: `scale(${Math.max(0, scale)})`,
              width: 300, padding: 20, borderRadius: 16,
              backgroundColor: f.color + '15',
              border: `1px solid ${f.color}30`,
            }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 18, fontWeight: '600', color: COLORS.text }}>{f.title}</div>
              <div style={{ fontSize: 14, color: COLORS.textSub, marginTop: 4 }}>{f.desc}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Scene 4: Stats (12-16s, frames 360-480)
const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const stats = [
    { value: '3', unit: '大AI引擎', color: COLORS.primary },
    { value: '10', unit: '免费人才', color: COLORS.green },
    { value: '100%', unit: '隐私安全', color: COLORS.accent },
    { value: '中英', unit: '双语支持', color: COLORS.secondary },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: 40, justifyContent: 'center' }}>
        {stats.map((s, i) => {
          const counter = interpolate(frame, [i * 10, 30 + i * 10], [0, 1], { extrapolateRight: 'clamp' });
          return (
            <div key={i} style={{ textAlign: 'center', opacity: counter }}>
              <div style={{ fontSize: 56, fontWeight: 'bold', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 18, color: COLORS.textSub, marginTop: 8 }}>{s.unit}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Scene 5: CTA (16-20s, frames 480-600)
const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { mass: 0.6, damping: 12 } });
  const glowPulse = Math.sin(frame / 10) * 0.3 + 0.7;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ textAlign: 'center', transform: `scale(${scale})` }}>
        <div style={{ fontSize: 40, fontWeight: 'bold', color: COLORS.text, marginBottom: 24 }}>
          立即免费下载
        </div>
        <div style={{
          display: 'inline-block',
          padding: '16px 48px',
          borderRadius: 16,
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
          fontSize: 24,
          fontWeight: '600',
          color: 'white',
          boxShadow: `0 0 ${40 * glowPulse}px ${COLORS.primary}60`,
        }}>
          🚀 github.com/lalalic/hireflow
        </div>
        <div style={{ marginTop: 20, fontSize: 18, color: COLORS.textSub }}>
          免费10个联系人 · 3大AI引擎 · 中英双语
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Main composition — 20 seconds at 30fps
export const HireFlowIntro: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={90}>
        <IntroScene />
      </Sequence>
      <Sequence from={90} durationInFrames={120}>
        <ProblemScene />
      </Sequence>
      <Sequence from={210} durationInFrames={150}>
        <SolutionScene />
      </Sequence>
      <Sequence from={360} durationInFrames={120}>
        <StatsScene />
      </Sequence>
      <Sequence from={480} durationInFrames={120}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
