import { Box, Button, Card, CardBody, Grid, GridItem, Heading, Input, Select, Stack, Text, useToast } from '@chakra-ui/react'
import Navbar from '../components/Navbar'
import Dropzone from '../components/Dropzone'
import { useState } from 'react'
import { uploadFile } from '../services/storage'
import { createDepot } from '../services/firestore'
export default function Upload(){
  const [file,setFile]=useState<File|null>(null); const [nom,setNom]=useState(''); const [role,setRole]=useState('Président'); const toast=useToast()
  const onSubmit = async ()=>{ try{ if(!file||!nom) return; const path=`depots/${nom}/${file.name}`; const meta=await uploadFile(path,file); await createDepot({ nom, role, fileUrl: meta.url, storagePath: meta.fullPath, size: meta.size, type: meta.contentType || file.type }); toast({title:'Déposé !',status:'success'}); setFile(null); setNom('') }catch(e:any){ toast({title:'Erreur dépôt', description:e.message, status:'error'}) } }
  return (
    <Box p={6}>
      <Navbar/>
      <Grid templateColumns={{base:'1fr', md:'1fr 1fr'}} gap={6} mt={6}>
        <GridItem>
          <Card><CardBody>
            <Heading size='md' mb={4}>Dépôt de document</Heading>
            <Stack>
              <Input placeholder='Nom complet' value={nom} onChange={e=>setNom(e.target.value)}/>
              <Select value={role} onChange={e=>setRole(e.target.value)}>
                <option>Président</option><option>Vice-Président</option><option>Trésorier</option><option>Secrétaire</option><option>Communication</option><option>Logistique</option><option>Événementiel</option>
              </Select>
              <Dropzone onFile={setFile}/>
              {file && <Text fontSize='sm' color='gray.600'>Fichier sélectionné : {file.name}</Text>}
              <Button onClick={onSubmit} isDisabled={!file||!nom}>Déposer</Button>
            </Stack>
          </CardBody></Card>
        </GridItem>
        <GridItem>
          <Card><CardBody>
            <Heading size='md' mb={4}>Infos</Heading>
            <Text color='gray.600'>Sélectionne ton rôle, ajoute ton nom, et glisse ton fichier. Le dépôt est horodaté et accessible à l'équipe admin.</Text>
          </CardBody></Card>
        </GridItem>
      </Grid>
    </Box>
  )
}
