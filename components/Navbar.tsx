import { Flex, Heading, Spacer, IconButton, useColorMode, Avatar, HStack, Button } from '@chakra-ui/react'
import { MoonIcon, SunIcon } from '@chakra-ui/icons'
import useAuth from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
export default function Navbar(){
  const { colorMode, toggleColorMode } = useColorMode()
  const { user, isAdmin, logout } = useAuth()
  const nav = useNavigate()
  return (
    <Flex bg='white' rounded='xl' p={4} shadow='sm' align='center'>
      <Heading size='md' color='brand.700'>Depot Manager</Heading>
      <Spacer/>
      <HStack spacing={2}>
        {isAdmin && <Button size='sm' onClick={()=>nav('/admin')} variant='outline'>Admin</Button>}
        <IconButton aria-label='mode' onClick={toggleColorMode} icon={colorMode==='light'? <MoonIcon/>:<SunIcon/>}/>
        <Avatar size='sm' name={user?.email || 'User'}/>
        {user && <Button size='sm' onClick={logout}>Se déconnecter</Button>}
      </HStack>
    </Flex>
  )
}
