import { prisma } from '@/lib/db';
import { auth } from '@/auth'
import { redirect } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeStep } from '@/components/themeSelector';
import DesignForm from '@/components/DesignForm';
import { ProfileSetupWizard } from '@/components/ProfileSetUpWizard';
import ChangePass from '@/components/ChangePass';


const page = async () => {
   const session = await auth();
    if (!session) {
      redirect("/login")
    }
    const user = await prisma.user.findUnique({
      where: {
        id: session?.user?.id
      }
    });
  return (
    <div className='flex flex-col gap-10 max-sm:pb-20 max-w-6xl mx-auto'>
      <h1 className='text-3xl font-bold'>Settings</h1>
      <div className='bg-sidebar-accent p-5 rounded-2xl shadow flex flex-col gap-5 relative min-h-fit'>
        <h2 className='text-2xl font-semibold'>Preferences</h2>
        <ThemeToggle />
         <ProfileSetupWizard user={user} />
      </div>
         <ChangePass />
    </div>
  )
}

export default page