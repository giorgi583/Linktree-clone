"use client"
import {useActionState, useEffect, useState} from "react"
import {changePassword} from "@/app/actions/auth"
import toast from "react-hot-toast"

const ChangePass = () => {
  const [state, formAction, isPending] = useActionState(changePassword, null)
  const [showPassword, setShowPassword] = useState(false)
useEffect(() => {
  if (state?.success) {
    toast.success('Password changed successfully')
  }
    if (state?.error) {
    toast.error('Failed to change password: ' + state.error)
  }}, [state])
  return (
    <div className='bg-sidebar-accent p-5 rounded-2xl shadow flex flex-col gap-5 relative min-h-fit'>
        <h1 className='text-2xl font-bold'>Security</h1>
        <p>Change your password at any time.</p>
        <form className='flex flex-col gap-5 max-w-md' action={formAction}>
            <div className='flex flex-col gap-2'>
                <label htmlFor='currentPassword'>Current Password</label>
                <input className='bg-background border border-input placeholder:text-muted-foreground focus-visible:outline-none p-1 disabled:cursor-not-allowed disabled:opacity-50' type={showPassword ? "text" : "password"} id='currentPassword' name='currentPassword' />
                
            </div>
            <div className='flex flex-col gap-2'>
                <label htmlFor='newPassword'>New Password</label>
                <input className='bg-background border border-input placeholder:text-muted-foreground focus-visible:outline-none p-1 disabled:cursor-not-allowed disabled:opacity-50' type={showPassword ? "text" : "password"} id='newPassword' name='newPassword' />
            </div>
            <div className='flex flex-col gap-2'>
                <label htmlFor='confirmPassword'>Confirm New Password</label>
                <input className='bg-background border border-input placeholder:text-muted-foreground focus-visible:outline-none p-1 disabled:cursor-not-allowed disabled:opacity-50' type={showPassword ? "text" : "password"} id='confirmPassword' name='confirmNewPassword' />
            </div>
            <div className='flex items-center'> 
                <input className='bg-background cursor-pointer w-5 mr-1 border border-input placeholder:text-muted-foreground focus-visible:outline-none p-1 disabled:cursor-not-allowed disabled:opacity-50' type='checkbox' id='submit' checked={showPassword} onChange={() => setShowPassword(!showPassword)} />
                <label htmlFor='submit'>{showPassword ? "Hide passwords" : "Show passwords"}</label>
            </div>
            <button className='bg-brand text-white hover:bg-brand/90 p-2 rounded-md' type='submit' disabled={isPending}>
                {isPending ? "Saving..." : "Save"}
            </button>
        </form>
    </div>
  )
}
      

export default ChangePass