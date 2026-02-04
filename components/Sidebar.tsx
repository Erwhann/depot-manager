import { Box, VStack, Button } from '@chakra-ui/react'
import { useNavigate, useLocation } from 'react-router-dom'
export default function Sidebar(){
  const nav = useNavigate(); const loc = useLocation()
  const items=[{label:'Dépôts',path:'/admin'},{label:'Statistiques',path:'/stats'}]
  return (
    <Box bg='white' p={4} rounded='xl' shadow='sm' minW='220px' h='fit-content'>
      <VStack align='stretch' spacing={2}>
        {items.map(it=> <Button key={it.path} justifyContent='flex-start' variant={loc.pathname===it.path?'solid':'ghost'} onClick={()=>nav(it.path)}>{it.label}</Button>)}
      </VStack>
    </Box>
  )
}
