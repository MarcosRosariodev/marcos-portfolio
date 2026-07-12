import type { Skill } from '../data/portfolioData';
import './SkillBar.css';

interface SkillBarProps {
  skill: Skill;
  yearSingular: string;
  yearPlural: string;
}

const MAX_YEARS = 2;

function SkillBar({ skill, yearSingular, yearPlural }: SkillBarProps) {
  const Icon = skill.icon;
  const fillPercent = Math.min(100, (skill.years / MAX_YEARS) * 100);
  const yearsLabel = skill.years === 1 ? yearSingular : yearPlural;

  return (
    <div className="skill-bar">
      <span className="skill-bar__icon" style={{ color: skill.color }} aria-hidden="true">
        <Icon />
      </span>
      <div className="skill-bar__track">
        <div className="skill-bar__fill" style={{ width: `${fillPercent}%` }}>
          <span className="skill-bar__label">
            {skill.years} {yearsLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SkillBar;
