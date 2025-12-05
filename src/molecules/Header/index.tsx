import './style.css';
import { navigationLinks } from './data';

interface Props {
  hideNavigation?: boolean;
}

export default function Header({ hideNavigation = false }: Props) {
  return (
    <header className="header container">
      <div>
        <p>let's hang</p>
        {!hideNavigation && (
          <nav>
            <ul>
              {navigationLinks.map((link, key) => (
                <li key={key}>
                  <a href={link.path}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      {!hideNavigation && <button>Sign in</button>}
    </header>
  );
}
