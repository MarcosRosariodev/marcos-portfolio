import { useLanguage } from '../contexts/LanguageContext';
import { skills, socialLinks, contactEmail, ContactIcon } from '../data/portfolioData';
import SkillBar from './SkillBar';
import avatar from '../assets/AudiMP.png';
import './Profile.css';

function Profile() {
  const { t } = useLanguage();

  return (
    <section className="profile">
      <div className="profile__top">
        <div className="profile__intro">
          <img className="profile__photo" src={avatar} alt="Marcos's profile photo" />
          <div>
            <h1 className="profile__greeting">{t.greetingName}</h1>
            <p className="profile__role">{t.role}</p>
          </div>
        </div>

        <aside className="profile__info">
          <div className="profile__info-block">
            <h3>{t.languagesTitle}</h3>
            <p>🇺🇸 {t.languageEnglish} — {t.fluencyFluent}</p>
            <p>🇧🇷 {t.languagePortuguese} — {t.fluencyNative}</p>
          </div>
          <div className="profile__info-block">
            <h3>{t.educationTitle}</h3>
            <p>{t.educationText}</p>
          </div>
        </aside>
      </div>

      <div className="profile__main">
        <div className="profile__about">
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>

          <div className="profile__socials">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                className="profile__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
              >
                <Icon />
              </a>
            ))}
          </div>

          <a
            className="profile__contact-button"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.contactMe}
            <ContactIcon />
          </a>
        </div>

        <div className="profile__skills">
          <h3 className="profile__skills-title">{t.experienceTitle}</h3>
          <p className="profile__skills-text">{t.experienceText}</p>
          {skills.map((skill) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              yearSingular={t.yearSingular}
              yearPlural={t.yearPlural}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Profile;
