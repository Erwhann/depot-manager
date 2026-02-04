import { Box, Button, Card, CardBody, Flex, Grid, GridItem, Input, Select } from '@chakra-ui/react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import DataTable from '../components/DataTable'
import { Depot, listenDepots, removeDepot, validateDepot } from '../services/firestore'
import { useEffect, useMemo, useState } from 'react'

export default function AdminDashboard(){
  const [rows, setRows] = useState<Depot[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  useEffect(() => {
    const unsub = listenDepots(setRows);
    return () => unsub();
  }, []);

  const filtered = useMemo(() =>
    rows.filter(r =>
      r.nom.toLowerCase().includes(search.toLowerCase()) ||
      r.role.toLowerCase().includes(search.toLowerCase())
    ),
  [rows, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = useMemo(() =>
    filtered.slice((page - 1) * perPage, page * perPage),
  [filtered, page, perPage]);

  const onValidate = async (id: string, val: boolean) => {
    await validateDepot(id, val);
  };

  const onDelete = async (id: string) => {
    await removeDepot(id);
  };

  const exportCSV = async () => {
    const header = 'Membre,Rôle,Fichier,Date,Statut\n';

    const content = filtered.map(r =>
      `${r.nom},${r.role},${r.fileUrl},${
        r.createdAt?.seconds
          ? new Date(r.createdAt.seconds * 1000).toLocaleString()
          : ''
      },${r.validated ? 'valide' : 'attente'}`
    ).join('\n');

    const blob = new Blob([header + content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'depots.csv';
    link.click();
  };

  return (
    <Box p={6}>
      <Navbar/>
      <Grid templateColumns={{ base: '1fr', lg: '240px 1fr' }} gap={6} mt={6}>
        <GridItem><Sidebar/></GridItem>

        <GridItem>
          <Card>
            <CardBody>
              <Flex gap={3} wrap='wrap' align='center' mb={4}>
                
                <Input
                  placeholder='Recherche…'
                  value={search}
                  onChange={e => { setPage(1); setSearch(e.target.value); }}
                  maxW='360px'
                />

                <Select
                  value={perPage}
                  onChange={e => { setPage(1); setPerPage(parseInt(e.target.value)); }}
                  maxW='120px'
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </Select>

                <Button onClick={exportCSV}>Exporter CSV</Button>

                <Flex ml='auto' gap={2}>
                  <Button variant='outline' isDisabled={page <= 1} onClick={() => setPage(p => p - 1)}>
                    Précédent
                  </Button>

                  <Button variant='solid' isDisabled>
                    {page} / {totalPages}
                  </Button>

                  <Button variant='outline' isDisabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                    Suivant
                  </Button>
                </Flex>
              </Flex>

              <DataTable rows={paginated} onValidate={onValidate} onDelete={onDelete}/>
            </CardBody>
          </Card>
        </GridItem>
      </Grid>
    </Box>
  );
}