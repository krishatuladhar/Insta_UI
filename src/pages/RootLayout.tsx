
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <main className='font-roboto'>
      <Outlet />
    </main>
  )
}

export default RootLayout