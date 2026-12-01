import { motion } from 'framer-motion';
import { MOTION_CONFIG, usePrefersReducedMotion } from '../../utils/motionConfig';

export default function TextReveal({
  text,
  lines,
  className = '',
  as = 'h2',
  delay = 0,
  mode = 'lines', // 'lines' | 'words'
  immediate = false,
  highlightWords = [],
  highlightClassName = 'text-[#8CD923]',
}) {
  const reduced = usePrefersReducedMotion();
  const Tag = as;

  if (reduced) {
    if (lines?.length) {
      return (
        <Tag className={className}>
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </Tag>
      );
    }
    return <Tag className={className}>{text}</Tag>;
  }

  const items =
    mode === 'lines' && lines?.length
      ? lines
      : (text || '').split(' ').filter(Boolean);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: mode === 'lines' ? 0.09 : 0.045,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: { y: '105%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: MOTION_CONFIG.durations.medium,
        ease: MOTION_CONFIG.easings.outExpo,
      },
    },
  };

  const motionProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: MOTION_CONFIG.viewport };

  return (
    <Tag className={className}>
      <motion.span
        variants={containerVariants}
        {...motionProps}
        className={mode === 'lines' ? 'block' : 'inline-flex flex-wrap gap-x-[0.26em]'}
      >
        {items.map((item, idx) => {
          const isHighlighted = highlightWords.some((hw) =>
            item.toLowerCase().includes(hw.toLowerCase())
          );
          return (
            <span
              key={idx}
              className={mode === 'lines' ? 'block overflow-hidden pb-1' : 'inline-block overflow-hidden pb-0.5'}
            >
              <motion.span
                variants={itemVariants}
                className={`inline-block will-change-transform ${isHighlighted ? highlightClassName : ''}`}
              >
                {item}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
