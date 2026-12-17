
import { PRESET_THEMES } from '@/lib/themes';
import PublicPage from './PublicPage'
import { Battery, ExternalLink, Wifi } from 'lucide-react'

const PublicPagePreview = ({user, links, socials}: any) => {
  const theme = user?.theme && PRESET_THEMES[user.theme] ? PRESET_THEMES[user.theme] : PRESET_THEMES.default;
  const customColors = user?.customColors ?? null;  
  const time = new Date().getHours() + ':' + new Date().getMinutes().toString().padStart(2, '0');
  return (
    <div className="flex justify-center items-center gap-5 max-sm:flex-col">
      <div id='scroll-container' className='rounded-4xl shadow-2xl max-w-80 max-h-140 overflow-y-scroll custom-scrollbar border-4 border-gray-500 ring-2 ring-offset-2 ring-border max-sm:order-2' style={{background: customColors?.background || theme.background, color: customColors?.textColor || theme.textColor}}>
        <div className='flex justify-between items-center pt-4 p-5 sticky top-0 z-100' style={{background: customColors?.background || theme.background}} >
          <div className='text-sm font-semibold mr-5'>
           {time}
          </div>
          <div className='bg-black rounded-full h-5 w-15'></div>
          <div className='flex justify-center items-center gap-2'>
            <div className='flex justify-center items-end gap-[2px]'>
           <div style={{backgroundColor: customColors?.textColor || theme.textColor}} className='h-1 w-0.5'></div>
           <div style={{backgroundColor: customColors?.textColor || theme.textColor}} className='h-1.5 w-0.5'></div>
           <div style={{backgroundColor: customColors?.textColor || theme.textColor}} className='h-2 w-0.5'></div>
           <div style={{backgroundColor: customColors?.textColor || theme.textColor}} className='h-2.5 w-0.5'></div>
            </div>
            <div>
              <Wifi size={15} style={{color: customColors?.textColor || theme.textColor}}/>
            </div>
            <div>
              <Battery size={15} style={{color: customColors?.textColor || theme.textColor}}/>
            </div>
          </div>
        </div>
        <PublicPage user={user} links={links} socials={socials}/>
      </div>
      <div className='bg-gray-300/50 p-3 rounded-full flex justify-center items-center max-sm:p-2 max-sm:order-1'>
        <a href={`/${user?.username}`} target='_blank' rel="noreferrer" className='max-h-fit'><ExternalLink size={17} /></a>
      </div>
    </div>
  )
}

export default PublicPagePreview