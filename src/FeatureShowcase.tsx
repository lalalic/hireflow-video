// Feature Deep-Dive Video — 30 seconds per feature
import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

const COLORS = {
  bg: '#0A0F1C',
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  green: '#10B981',
  pink: '#EC4899',
  accent: '#F59E0B',
  text: '#FAFAFA',
  textSub: '#A1A1AA',
};

interface FeatureSlideProps {
  icon: string;
  title: string;
  subtitle: string;
  bullets: string[];
  accentColor: string;
}

const FeatureSlide: React.FC<FeatureSlideProps> = ({ icon, title, subtitle, bullets, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { mass: 0.5, damping: 10 } });
  const subtitleOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center', padding: 60 }}>
      {/* Accent glow */}
      <div style={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: `radial-gradient(circle, ${accentColor}20, transparent)`,
        top: '10%', right: '10%',
      }} />

      <div style={{ maxWidth: 800, textAlign: 'center' }}>
        <div style={{ fontSize: 64, transform: `scale(${titleScale})`, marginBottom: 16 }}>{icon}</div>
        <div style={{
          fontSize: 42, fontWeight: 'bold', color: COLORS.text,
          transform: `scale(${titleScale})`,
        }}>
          {title}
        </div>
        <div style={{ opacity: subtitleOpacity, fontSize: 22, color: accentColor, marginTop: 12 }}>
          {subtitle}
        </div>

        <div style={{ marginTop: 40, textAlign: 'left', maxWidth: 500, margin: '40px auto 0' }}>
          {bullets.map((bullet, i) => {
            const bOpacity = interpolate(frame, [30 + i * 12, 42 + i * 12], [0, 1], { extrapolateRight: 'clamp' });
            const bX = interpolate(frame, [30 + i * 12, 42 + i * 12], [-20, 0], { extrapolateRight: 'clamp' });
            return (
              <div key={i} style={{
                opacity: bOpacity, transform: `translateX(${bX}px)`,
                fontSize: 20, color: COLORS.textSub, marginBottom: 14,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <span style={{ color: accentColor, fontSize: 16 }}>●</span>
                {bullet}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const FeatureShowcase: React.FC = () => {
  const SLIDE_DURATION = 120; // 4 seconds per feature

  const features: FeatureSlideProps[] = [
    {
      icon: '🤖',
      title: 'AI候选人评分',
      subtitle: '智能匹配，精准招聘',
      bullets: ['0-100分综合评分', '多维度能力分析', '自动排序推荐'],
      accentColor: COLORS.primary,
    },
    {
      icon: '✉️',
      title: '智能外联消息',
      subtitle: '个性化沟通，提高回复率',
      bullets: ['一键生成个性化消息', '多种语气风格', '支持中英双语'],
      accentColor: COLORS.secondary,
    },
    {
      icon: '🎯',
      title: 'AI面试问题',
      subtitle: '针对性提问，高效面试',
      bullets: ['根据简历自动生成', '技术+行为双维度', '自定义难度级别'],
      accentColor: COLORS.pink,
    },
    {
      icon: '📊',
      title: '可视化招聘流程',
      subtitle: '一目了然，掌控全局',
      bullets: ['拖拽式看板管理', '实时进度追踪', '数据分析报表'],
      accentColor: COLORS.green,
    },
    {
      icon: '🔒',
      title: '隐私安全',
      subtitle: '数据100%本地存储',
      bullets: ['SQLite本地数据库', '不上传任何数据', 'AI请求端到端加密'],
      accentColor: COLORS.accent,
    },
  ];

  return (
    <AbsoluteFill>
      {features.map((feature, i) => (
        <Sequence key={i} from={i * SLIDE_DURATION} durationInFrames={SLIDE_DURATION}>
          <FeatureSlide {...feature} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
