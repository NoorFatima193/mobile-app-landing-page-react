import React from 'react';

interface HeaderProps {
    title: string;
    description1?: string;
    description2?: string;
    isCentered?: boolean;
    children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, description1, description2, isCentered = false, children }) => {
    return (
        <section className="header container">
            <h1 className={isCentered ? "center" : ""}>{title}</h1>
            {description1 && <p className={isCentered ? "center" : ""}>{description1}</p>}
            {description2 && <p className={isCentered ? "center" : ""}>{description2}</p>}
            {children}
        </section>
    );
};

export default Header;
