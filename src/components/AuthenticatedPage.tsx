import LoginPage from '@/app/login/page';
import { useUserService } from '@/resources/users/user.service'

interface AuthenticatedPageProps {
  children: React.ReactNode
}
export const AuthenticatedPage: React.FC<AuthenticatedPageProps> = ({ children }) => {
  const auth = useUserService();
  if (!auth.isSessionValid()) {
    return <LoginPage />
  }
  return (
    <>
      {children}
    </>
  )
}