import { Box, Text } from '@chakra-ui/react'
import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
export default function Dropzone({ onFile }:{ onFile:(f:File)=>void }){
  const onDrop = useCallback((accepted:File[])=>{ if(accepted[0]) onFile(accepted[0]) },[onFile])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })
  return (
    <Box {...getRootProps()} border='2px dashed' borderColor={isDragActive?'brand.500':'gray.300'} rounded='xl' p={8} textAlign='center' bg={isDragActive?'brand.50':'white'} cursor='pointer'>
      <input {...getInputProps()} />
      <Text fontWeight='600' color='gray.700'>Glissez-déposez votre fichier ici</Text>
      <Text fontSize='sm' color='gray.500'>ou cliquez pour sélectionner</Text>
    </Box>
  )
}
