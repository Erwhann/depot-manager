import { Table, Thead, Tbody, Tr, Th, Td, HStack, IconButton, Badge } from '@chakra-ui/react'
import { CheckIcon, DeleteIcon } from '@chakra-ui/icons'
import { Depot } from '../services/firestore'
export default function DataTable({ rows, onValidate, onDelete }:{ rows:Depot[]; onValidate:(id:string,val:boolean)=>void; onDelete:(id:string)=>void }){
  return (
    <Table size='sm' variant='simple'>
      <Thead><Tr><Th>Membre</Th><Th>Rôle</Th><Th>Fichier</Th><Th>Date</Th><Th>Statut</Th><Th textAlign='right'>Actions</Th></Tr></Thead>
      <Tbody>
        {rows.map(r=> (
          <Tr key={r.id}>
            <Td>{r.nom}</Td>
            <Td>{r.role}</Td>
            <Td><a href={r.fileUrl} target='_blank'>Télécharger</a></Td>
            <Td>{r.createdAt?.seconds? new Date(r.createdAt.seconds*1000).toLocaleString(): ''}</Td>
            <Td>{r.validated? <Badge colorScheme='green'>Validé</Badge>: <Badge>En attente</Badge>}</Td>
            <Td textAlign='right'>
              <HStack justify='end'>
                {r.id && <IconButton aria-label='valider' size='sm' icon={<CheckIcon/>} onClick={()=>onValidate(r.id!, !r.validated)}/>} 
                {r.id && <IconButton aria-label='supprimer' size='sm' colorScheme='red' icon={<DeleteIcon/>} onClick={()=>onDelete(r.id!)}/>} 
              </HStack>
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  )
}
