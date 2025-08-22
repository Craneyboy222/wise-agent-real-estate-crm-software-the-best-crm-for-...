import { getServerSession } from 'next-auth';
export default async function Admin(){
  const session = await getServerSession() as any;
  const role = (session as any)?.role || 'Viewer';
  if(role !== 'Owner') return <main className="p-8">Access denied</main>;
  return <main className="p-8">Admin area (Owner only)</main>;
}
