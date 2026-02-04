import { Box, Card, CardBody, Grid, GridItem, Heading } from '@chakra-ui/react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { listenDepots, Depot } from '../services/firestore'
import { useEffect, useMemo, useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts'
export default function Stats(){
  const [rows,setRows]=useState<Depot[]>([]); useEffect(()=>{ const unsub=listenDepots(setRows); return ()=>unsub() },[])
  const byRole = useMemo(()=>{ const m:Record<string,number>={}; rows.forEach(r=>{ m[r.role]=(m[r.role]||0)+1 }); return Object.entries(m).map(([name,value])=>({name,value})) },[rows])
  const byStatus = useMemo(()=>{ const ok=rows.filter(r=>r.validated).length; const ko=rows.length-ok; return [{name:'Validés',value:ok},{name:'En attente',value:ko}] },[rows])
  const COLORS=['#4f46e5','#a5b4fc','#22c55e','#ef4444','#f59e0b']
  return (
    <Box p={6}>
      <Navbar/>
      <Grid templateColumns={{base:'1fr', lg:'240px 1fr'}} gap={6} mt={6}>
        <GridItem><Sidebar/></GridItem>
        <GridItem>
          <Grid templateColumns={{base:'1fr', md:'1fr 1fr'}} gap={6}>
            <Card><CardBody>
              <Heading size='md' mb={3}>Répartition par rôle</Heading>
              <Box h='260px'>
                <ResponsiveContainer width='100%' height='100%'>
                  <BarChart data={byRole}><XAxis dataKey='name'/><YAxis/><Tooltip/><Bar dataKey='value' fill='#4f46e5'/></BarChart>
                </ResponsiveContainer>
              </Box>
            </CardBody></Card>
            <Card><CardBody>
              <Heading size='md' mb={3}>Statut des dépôts</Heading>
              <Box h='260px'>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={byStatus} dataKey='value' nameKey='name' outerRadius={80} label>
                      {byStatus.map((_,i)=>(<Cell key={i} fill={COLORS[i%COLORS.length]}/>))}
                    </Pie>
                    <Tooltip/>
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardBody></Card>
          </Grid>
        </GridItem>
      </Grid>
    </Box>
  )
}
