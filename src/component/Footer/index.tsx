import React from 'react';
import Link from 'next/link';
import styles from './footer.module.scss';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={['row', styles.footerNav].join(' ')}>
                    <div className="col-md-4">
                        <Link href="/">
                            <a>
                                <img src="\images\rezumio logo bg.png" alt="wtfresume logo (resume builder)" className={styles.logo} />
                            </a>
                        </Link>
                    </div>
                    <div className="col-md-4">
                        <ul>
                            <li className={styles.footerNavTitle}>PAGES</li>
                            <li>
                                <Link href="/resume-builder">
                                    <a>Resume Builder</a>
                                </Link>
                            </li>

                        </ul>
                    </div>
                    <div className="col-md-4">
                        <ul>
                            <li>
                                {/* <Link to="/insurance-api-service">
                                Insurance APIs
                            </Link> */}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className={styles.footerCopyright}>Rezumio</div>
        </footer>
    );
}
