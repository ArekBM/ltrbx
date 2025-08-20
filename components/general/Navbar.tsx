import Link from "next/link";
import { Button } from "../ui/button";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className='flex items-center justify-between py-5'>
      <Link href='/' className='flex items-center gap-2'>
        <h1>Add Icon</h1>
        <h1 className='text-2xl font-bold'>
            Add<span className='text-primary'>Logo</span>
        </h1>
      </Link>

      <div className='flex items-center gap-4'>
        <ThemeToggle />
        <Button><a href='/login'>Login</a></Button>
      </div>
    </nav>
  );
}
