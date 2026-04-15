import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import Button from "../../button";
import styles from "./index.module.css";

export default function AuthElement() {
  const { data: session, status } = useSession();
  if (status === "authenticated" && session?.user) {
    const userId = session.user.fdlst_private_userId;

    return (
      <div className={styles.container}>
        <span>Hello, {session.user.name}</span>
        <div className={styles.nav}>
          <Button variant="outline">
            <Link href={`/list/${userId}`}>
              Your Wish List
            </Link>
          </Button>
          <Button clickHandler={() => signOut()}>
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Button clickHandler={() => signIn("github")}>
        Sign In
      </Button>
    </div>
  );
}