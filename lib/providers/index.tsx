'use client'
import { SubportPlayer } from '@/app/context'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react'

const queryClient = new QueryClient();


function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      
      <SubportPlayer>
      {children}
      </SubportPlayer>
</QueryClientProvider>  )
}

export default Providers