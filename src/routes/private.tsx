
import { auth } from '../services/firebaseConnection'
import { onAuthStateChanged } from 'firebase/auth'
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

interface PrivateProps {
  children: ReactNode
}

export function Private({ children }: PrivateProps): any {
  const [loading, setLoading] = useState(true);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        const userData = {
          uid: user?.uid,
          email: user?.email
        }

        localStorage.setItem('@reactLinks', JSON.stringify(userData));

        setLoading(false);
        setSigned(true);
      }else {
        setLoading(false);
        setSigned(false);
        localStorage.removeItem('@reactLinks');
      }
    });

    return () => {
      unsub();
    };
  }, []); 

  if (loading) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <p className='text-2xl font-bold text-white'>Carregando...</p>
      </div>
    )
  }

  if (!signed) {
    return <Navigate to="/login" />
  }
        
  return children; 
}