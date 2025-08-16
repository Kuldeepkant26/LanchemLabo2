import Link from 'next/link';

const Logo = (props: { sticky: boolean }) => {
    const { sticky } = props;
    const textClass = sticky
        ? 'text-secondary dark:text-white'
        : 'text-white';
    return (
        <Link href="/">
            <span className={`hidden xsm:block ${textClass} font-extrabold tracking-wide text-2xl`}>
                Lanchem Labo
            </span>
            <span className={`block xsm:hidden ${textClass} font-extrabold tracking-wide text-lg`}>
                Lanchem Labo
            </span>
        </Link>
    );
};

export default Logo;
