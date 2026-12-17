"use client";

import { useEffect, useState } from "react";
import {
  Alert, AppBar, Box, Card, CardContent, Chip, CircularProgress,
  Container, Grid, Stack, Toolbar, Typography
} from "@mui/material";
import AgricultureOutlinedIcon from "@mui/icons-material/AgricultureOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";

type ApiHealth = {
  application: string;
  status: string;
  timestamp: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export default function HomePage() {
  const [health, setHealth] = useState<ApiHealth | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/v1/health`)
      .then((response) => {
        if (!response.ok) throw new Error(`API respondeu HTTP ${response.status}`);
        return response.json() as Promise<ApiHealth>;
      })
      .then(setHealth)
      .catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : "Não foi possível conectar à API.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", pb: 6 }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <AgricultureOutlinedIcon sx={{ mr: 1.5 }} />
          <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>SoloTech</Typography>
          <Chip label="Versão inicial" color="default" variant="outlined"
            sx={{ color: "white", borderColor: "rgba(255,255,255,.5)" }} />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 5 }}>
        <Stack spacing={1} sx={{ mb: 4 }}>
          <Typography variant="overline" color="primary.main" fontWeight={700}>
            AGRICULTURA DE PRECISÃO
          </Typography>
          <Typography variant="h4">Análise e interpretação de solos</Typography>
          <Typography color="text.secondary" maxWidth={720}>
            Base tecnológica do SoloTech. A interpretação agronômica será habilitada
            somente após a transcrição e validação das regras do Manual RS/SC 2016.
          </Typography>
        </Stack>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ height: "100%" }}>
              <CardContent>
                <ScienceOutlinedIcon color="primary" fontSize="large" />
                <Typography variant="h6" sx={{ mt: 1 }}>Análises de solo</Typography>
                <Typography color="text.secondary" variant="body2">
                  Formulário laboratorial será desenvolvido na próxima etapa.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ height: "100%" }}>
              <CardContent>
                <AgricultureOutlinedIcon color="primary" fontSize="large" />
                <Typography variant="h6" sx={{ mt: 1 }}>Culturas</Typography>
                <Typography color="text.secondary" variant="body2">
                  Cadastro será preenchido conforme o escopo efetivo do manual.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ height: "100%" }}>
              <CardContent>
                <StorageOutlinedIcon color="primary" fontSize="large" />
                <Typography variant="h6" sx={{ mt: 1 }}>Banco de dados</Typography>
                <Typography color="text.secondary" variant="body2">
                  PostgreSQL com migrações versionadas pelo Flyway.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card variant="outlined" sx={{ mt: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Conexão com o backend</Typography>
            {loading && <Stack direction="row" spacing={1} alignItems="center"><CircularProgress size={20} /><Typography>Verificando API...</Typography></Stack>}
            {error && <Alert severity="warning">{error}. Confira se o backend está executando em {API_URL}.</Alert>}
            {health && <Alert severity="success">API conectada: {health.application} — {health.status}</Alert>}
          </CardContent>
        </Card>

        <Alert severity="info" sx={{ mt: 3 }}>
          Esta versão inicial é apenas a fundação técnica. Não utilize o sistema para
          emitir recomendações agronômicas até a validação das regras e dos cálculos.
        </Alert>
      </Container>
    </Box>
  );
}
