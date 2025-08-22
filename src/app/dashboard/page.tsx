import { getServerSession } from 'next-auth';
export default async function Dashboard(){
  const session = await getServerSession() as any;
  if(!session) return <main className="p-8">Please <a href="/api/auth/signin" className="underline">sign in</a>.</main>;
  return <main className="p-8">Welcome to your dashboard, role: {String((session as any).role||'Viewer')}</main>;
}
