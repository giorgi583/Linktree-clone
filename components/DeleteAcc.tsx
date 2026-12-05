"use client"
import {deleteAccount} from "@/app/actions/auth"

const DeleteAcc = () => {
    const deleteAccountt = async () => {
    const confirmed = window.confirm("Are you sure you want to delete your account? This action cannot be undone.")
    if (!confirmed) return
    deleteAccount(null) }
  return (
    <div className='bg-sidebar-accent p-10 rounded-2xl relative shadow'>
        <div className='flex flex-col gap-2 mb-5'>
                <h3 className='text-lg font-semibold'>Manage account deletion</h3>
                <p className='text-muted-foreground'>
                    Deleting your account is a permanent action and cannot be undone.
                </p>
            </div>
            <button onClick={deleteAccountt} className='bg-destructive text-destructive-foreground p-3 rounded-lg text-white'>
                Delete Account
            </button>
        
    </div>
  )
}

export default DeleteAcc