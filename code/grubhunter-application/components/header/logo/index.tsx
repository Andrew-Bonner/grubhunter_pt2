import Image from "next/image";
import Link from "next/link";
import styles from "./index.module.css";
import logo from "@/public/assets/logo.svg";

const Logo = () => {
  return (
    <div className={styles.root}>
      <Link href="/">
        <Image
          src={logo}
          alt="GrubHunter Logo"
          fill
          priority
        />
      </Link>
    </div>
  );
};

export default Logo;