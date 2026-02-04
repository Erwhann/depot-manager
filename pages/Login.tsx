import { Box, Button, Card, CardBody, Heading, Input, Stack, Text } from '@chakra-ui/react'
import { useState } from 'react'
import useAuth from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
export default function Login(){
  const { loginEmail, loginGoogle, user } = useAuth()
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [err,setErr]=useState('')
  const nav = useNavigate()
  const onSubmit = async ()=>{ try{ setErr(''); await loginEmail(email,password); nav('/upload') }catch(e:any){ setErr(e.message) } }
  if(user) nav('/upload')
  return (
    <Box maxW='420px' mx='auto' mt={20}>
      <Card><CardBody>
        <Heading size='md' mb={4}>Connexion</Heading>
        <Stack>
          <Input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)}/>
          <Input placeholder='Mot de passe' type='password' value={password} onChange={e=>setPassword(e.target.value)}/>
          {err && <Text color='red.500'>{err}</Text>}
          <Button onClick={onSubmit}>Se connecter</Button>
          <Button variant='outline' onClick={async()=>{ try{ await loginGoogle(); nav('/upload') }catch(e:any){ setErr(e.message) } }}>Se connecter avec Google</Button>
        </Stack>
      </CardBody></Card>
    </Box>
  )
}
