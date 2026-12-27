import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import styles from '../../../pages/index.module.css';
import HomepageFeatures from '../../../components/HomepageFeatures';

// The 404 page: what happened, the way home, and the courses as on the homepage. The theme's own page only asked the
// reader to complain to the site that linked here.
export default function NotFoundContent() {
  return (
    <>
      <header className={clsx('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          <h1 className="hero__title">
            <Translate id="theme.NotFound.title" description="The title of the 404 page">
              Page Not Found
            </Translate>
          </h1>
          <p className="hero__subtitle">
            <Translate id="notFound.text" description="The text of the 404 page">
              The page may have moved. Pick a course below, or start from the homepage.
            </Translate>
          </p>
          <Link className="button button--secondary button--lg" to="/">
            <Translate id="notFound.home" description="The homepage button of the 404 page">
              Go to homepage
            </Translate>
          </Link>
        </div>
      </header>
      <main>
        <HomepageFeatures />
      </main>
    </>
  );
}
