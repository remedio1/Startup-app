import Link from "next/link";
import Image from "next/image";
import { auth, signOut, signIn } from "../../auth";

const Navbar = async () => {
  const session = await auth();

  return (
    <header className="bg-white px-5 py-5 font-work-sans">
      <nav className="flex justify-between items-center">
        <Link href="/public">
          <Image src="/logo.png" alt="" width={144} height={32}></Image>
        </Link>
        <div className="flex items-center gap-5 text-black font-semibold">
          {session && session?.user ? (
            <>
              <Link href="/startup/create">
                <span>Create</span>
              </Link>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button className="cursor-pointer" type="submit">
                  Logout
                </button>
              </form>
              <Link href={`/user/${session?.user?.id}`}>
                <span>{session?.user?.name}</span>
              </Link>
            </>
          ) : (
            <form
              action={async () => {
                "use server";
                await signIn("github");
              }}
            >
              <button type="submit" className=" cursor-pointer">
                Login
              </button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
