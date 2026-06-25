import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  Divider,
  FAB,
  IconButton,
  List,
  ListItem,
  Menu,
  MenuItem,
  NavigationDrawer,
  NavigationRail,
  Progress,
  Radio,
  SearchBar,
  Sheet,
  Slider,
  Snackbar,
  Stack,
  Switch,
  Tabs,
  TextField,
  Textarea,
  TopBar,
  Tooltip
} from 'brut';
import 'brut/style.css';

const navigationItems = [
  { label: 'Workspace', icon: '▣' },
  { label: 'Nodes', icon: '⟐' },
  { label: 'Graph', icon: '⟡' },
  { label: 'Archive', icon: '⌂' }
];

function ShowcaseSection({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="showcase-section">
      <div className="showcase-section__header">
        <Badge tone="accent">{eyebrow}</Badge>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function PreviewTile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Card eyebrow={label} heading={label}>
      {children}
    </Card>
  );
}

export function App() {
  const [name, setName] = useState('Brutalista');
  const [email, setEmail] = useState('hola@demo.dev');
  const [notes, setNotes] = useState('');
  const [search, setSearch] = useState('query database');
  const [tab, setTab] = useState('preview');
  const [checkbox, setCheckbox] = useState(true);
  const [radio, setRadio] = useState('alpha');
  const [switched, setSwitched] = useState(true);
  const [slider, setSlider] = useState(72);
  const [menuOpen, setMenuOpen] = useState(true);

  const slug = useMemo(
    () =>
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
    [name]
  );

  const leadingIcon = <span aria-hidden="true">⌕</span>;

  return (
    <div className="page-shell">
      <TopBar
        heading="brut showcase"
        actions={
          <Stack direction="row" gap="sm" align="center" wrap>
            <Chip tone="accent">system-first</Chip>
            <IconButton icon={<span aria-hidden="true">☰</span>} label="Open navigation" />
          </Stack>
        }
      />

      <div className="layout-shell">
        <NavigationDrawer heading="Navigation" className="sidebar sidebar--drawer">
          <SearchBar placeholder="Search views" value={search} onChange={(event) => setSearch(event.target.value)} leadingIcon={leadingIcon} />
          <Divider />
          <Stack gap="xs">
            {navigationItems.map((item, index) => (
              <Button key={item.label} variant={index === 0 ? 'primary' : 'secondary'} leadingIcon={<span aria-hidden="true">{item.icon}</span>}>
                {item.label}
              </Button>
            ))}
          </Stack>
          <Divider />
          <Menu>
            <MenuItem label="Workspace settings" />
            <MenuItem label="Sync status" />
            <MenuItem label="Theme tokens" />
          </Menu>
        </NavigationDrawer>

        <NavigationRail className="sidebar sidebar--rail">
          <Button variant="primary" size="sm">W</Button>
          <Button variant="secondary" size="sm">N</Button>
          <Button variant="secondary" size="sm">G</Button>
          <Button variant="secondary" size="sm">A</Button>
          <Divider />
          <FAB icon={<span aria-hidden="true">+</span>} label="Create item" />
        </NavigationRail>

        <main className="showcase-main">
          <header className="hero hero--dense">
            <div className="hero__copy">
              <Stack direction="row" gap="sm" align="center" wrap>
                <Avatar initials="BR" size="sm" />
                <Badge tone="inverse">stitch distilled</Badge>
                <Chip tone="accent">all components</Chip>
              </Stack>
              <h1>Demo completa de la libreria brut</h1>
              <p>
                Esta galeria traduce el proyecto de Stitch a una libreria React/Vite con el mismo lenguaje duro, grillas densas y estados funcionales.
              </p>
              <Stack direction="row" gap="sm" wrap>
                <Button>Primary CTA</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <IconButton icon={<span aria-hidden="true">↗</span>} label="Open external" />
                <FAB icon={<span aria-hidden="true">+</span>} label="Create" />
              </Stack>
            </div>

            <Card
              eyebrow={<Badge tone="default">Live preview</Badge>}
              heading="Panel de estado"
              description="Los valores de esta tarjeta se actualizan con controles reales para ver densidad, bordes y tipografia."
              footer={<Button size="sm">Action</Button>}
            >
              <Stack gap="sm">
                <Progress value={slider} label="Cobertura visual" />
                <Alert tone="info" heading="Sistema sincronizado">
                  La libreria ya expone navegación, selección, feedback, overlays y primitives de formulario.
                </Alert>
                <Stack direction="row" gap="sm" wrap>
                  <Badge tone="success">Sync</Badge>
                  <Badge tone="danger">Alert</Badge>
                  <Chip tone="accent">Dense grid</Chip>
                </Stack>
                <Badge tone="inverse">{email}</Badge>
              </Stack>
            </Card>
          </header>

          <main className="content-grid">
            <ShowcaseSection eyebrow="01" title="Navigation" description="Componentes de orientación, shell y búsqueda.">
              <div className="grid-3">
                <PreviewTile label="Breadcrumbs">
                  <Breadcrumbs
                    items={[
                      { label: 'System', href: '#' },
                      { label: 'Components', href: '#' },
                      { label: 'Navigation', current: true }
                    ]}
                  />
                </PreviewTile>

                <PreviewTile label="TopBar">
                  <TopBar heading="Navigation shell" actions={<Badge>Desktop</Badge>} />
                </PreviewTile>

                <PreviewTile label="NavigationDrawer">
                  <NavigationDrawer heading="Drawer preview">
                    <Stack gap="xs">
                      <Button>Inbox</Button>
                      <Button variant="secondary">Projects</Button>
                      <Button variant="secondary">Archive</Button>
                    </Stack>
                  </NavigationDrawer>
                </PreviewTile>

                <PreviewTile label="NavigationRail">
                  <NavigationRail>
                    <Stack gap="xs">
                      <Button size="sm">A</Button>
                      <Button size="sm" variant="secondary">B</Button>
                      <Button size="sm" variant="secondary">C</Button>
                    </Stack>
                  </NavigationRail>
                </PreviewTile>

                <PreviewTile label="SearchBar">
                  <SearchBar placeholder="Global search" value={search} onChange={(event) => setSearch(event.target.value)} leadingIcon={leadingIcon} />
                </PreviewTile>

                <PreviewTile label="Menu">
                  <Stack gap="sm">
                    <Menu>
                      <MenuItem label="New document" />
                      <MenuItem label="Duplicate" />
                      <MenuItem label="Delete" />
                    </Menu>
                    <Button variant="secondary" onClick={() => setMenuOpen((value) => !value)}>
                      {menuOpen ? 'Close menu' : 'Open menu'}
                    </Button>
                  </Stack>
                </PreviewTile>
              </div>
            </ShowcaseSection>

            <ShowcaseSection eyebrow="02" title="Inputs" description="Controles formales con foco, helper text y estados.">
              <div className="grid-2">
                <PreviewTile label="TextField">
                  <TextField label="Nombre" value={name} onChange={(event) => setName(event.target.value)} helperText="Campo de texto primario." />
                </PreviewTile>

                <PreviewTile label="Textarea">
                  <Textarea label="Notas" value={notes} onChange={(event) => setNotes(event.target.value)} helperText="Textarea de varias lineas." />
                </PreviewTile>

                <PreviewTile label="Email field">
                  <TextField label="Email" value={email} onChange={(event) => setEmail(event.target.value)} helperText="Campo de email sincronizado con el preview." />
                </PreviewTile>

                <PreviewTile label="Checkbox / Radio">
                  <Stack gap="sm">
                    <Checkbox label="Enable webhooks" checked={checkbox} onChange={(event) => setCheckbox(event.target.checked)} />
                    <Radio label="Alpha" name="variant" checked={radio === 'alpha'} onChange={() => setRadio('alpha')} />
                    <Radio label="Beta" name="variant" checked={radio === 'beta'} onChange={() => setRadio('beta')} />
                  </Stack>
                </PreviewTile>

                <PreviewTile label="Switch / Slider">
                  <Stack gap="sm">
                    <Switch label="Verbose logging" checked={switched} onChange={(event) => setSwitched(event.target.checked)} />
                    <Slider label="Coverage" min={0} max={100} value={slider} onChange={(event) => setSlider(Number(event.target.value))} />
                  </Stack>
                </PreviewTile>
              </div>
            </ShowcaseSection>

            <ShowcaseSection eyebrow="03" title="Selection" description="Estados de navegación por tabs, chips, badges y listas.">
              <div className="grid-2">
                <PreviewTile label="Tabs">
                  <Tabs
                    value={tab}
                    onValueChange={setTab}
                    items={[
                      { id: 'preview', label: 'Preview', content: 'Vista del componente en contexto.' },
                      { id: 'tokens', label: 'Tokens', content: 'Colores, sombras, bordes y tipografia.' },
                      { id: 'states', label: 'States', content: 'Hover, active, disabled y focus.' }
                    ]}
                  />
                </PreviewTile>

                <PreviewTile label="Badges / Chips">
                  <Stack direction="row" gap="sm" wrap>
                    <Badge>Default</Badge>
                    <Badge tone="inverse">Inverse</Badge>
                    <Badge tone="accent">Accent</Badge>
                    <Badge tone="success">Success</Badge>
                    <Badge tone="danger">Danger</Badge>
                    <Chip>Default chip</Chip>
                    <Chip tone="accent">Accent chip</Chip>
                    <Chip tone="warning">Warning chip</Chip>
                    <Chip tone="danger">Danger chip</Chip>
                  </Stack>
                </PreviewTile>

                <PreviewTile label="List">
                  <List>
                    <ListItem heading="Workspace" meta="12 items" />
                    <ListItem heading="Archive" meta="34 items" />
                    <ListItem heading="Pinned" meta="4 items" />
                  </List>
                </PreviewTile>

                <PreviewTile label="Progress">
                  <Stack gap="sm">
                    <Progress value={slider} label="Coverage" />
                    <Progress value={38} label="Import health" />
                  </Stack>
                </PreviewTile>
              </div>
            </ShowcaseSection>

            <ShowcaseSection eyebrow="04" title="Feedback and overlays" description="Bloques de feedback, modales, sheets y microinteracciones.">
              <div className="grid-2">
                <PreviewTile label="Alert + Snackbar">
                  <Stack gap="sm">
                    <Alert tone="success" heading="Build green">
                      El bundle compila y los tipos salen al `dist` de la libreria.
                    </Alert>
                    <Snackbar action={<Button size="sm">Undo</Button>}>Guardado hace unos segundos.</Snackbar>
                  </Stack>
                </PreviewTile>

                <PreviewTile label="Dialog + Sheet">
                  <Stack gap="sm">
                    <Dialog heading="Confirm delete">
                      <p style={{ margin: 0 }}>Los overlays usan la misma estructura dura del resto del sistema.</p>
                      <Divider />
                      <Stack direction="row" gap="sm" wrap>
                        <Button variant="secondary">Cancel</Button>
                        <Button>Delete</Button>
                      </Stack>
                    </Dialog>
                    <Sheet heading="Bottom sheet">
                      <p style={{ margin: 0 }}>Panel inferior para acciones contextuales y contenido temporal.</p>
                    </Sheet>
                  </Stack>
                </PreviewTile>

                <PreviewTile label="Tooltip + FAB">
                  <Stack direction="row" gap="sm" align="center" wrap>
                    <Tooltip label="Helpful hint" />
                    <FAB icon={<span aria-hidden="true">+</span>} label="Create new item" />
                  </Stack>
                </PreviewTile>

                <PreviewTile label="Divider / IconButton / Avatar">
                  <Stack gap="sm">
                    <Stack direction="row" gap="sm" align="center" wrap>
                      <Avatar initials="JD" />
                      <Avatar initials="MS" />
                      <Avatar initials="UX" size="lg" />
                    </Stack>
                    <Divider />
                    <Stack direction="row" gap="sm" align="center" wrap>
                      <IconButton icon={<span aria-hidden="true">↗</span>} label="External link" />
                      <IconButton icon={<span aria-hidden="true">⤓</span>} label="Download" />
                    </Stack>
                  </Stack>
                </PreviewTile>
              </div>
            </ShowcaseSection>

            <ShowcaseSection eyebrow="05" title="Card matrix" description="Variaciones de tarjeta para usos contenedores y densos.">
              <div className="grid-3">
                <Card eyebrow="Card" heading="Container" description="Bloque base para secciones y resúmenes.">
                  <Stack gap="sm">
                    <Badge tone="accent">Primary container</Badge>
                    <Button size="sm">Inspect</Button>
                  </Stack>
                </Card>

                <Card eyebrow="Card" heading="Dense block" description="Pensado para layouts compactos y de alta densidad.">
                  <Stack gap="xs">
                    <ListItem heading="Node A" meta="online" />
                    <ListItem heading="Node B" meta="offline" />
                  </Stack>
                </Card>

                <Card eyebrow="Card" heading="Action card" description="Encapsula acciones y feedback sin perder lectura.">
                  <Stack direction="row" gap="sm" wrap>
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                  </Stack>
                </Card>
              </div>
            </ShowcaseSection>

            <ShowcaseSection eyebrow="06" title="Playground" description="Estado vivo de la demo para revisar valores y jerarquías.">
              <Card
                eyebrow={<Badge tone="default">Live state</Badge>}
                heading={`Slug: ${slug || 'demo'}`}
                description="El preview usa datos reales para validar comportamiento y jerarquía visual."
              >
                <Stack gap="sm">
                  <Stack direction="row" gap="sm" wrap>
                    <Badge tone="accent">{radio.toUpperCase()}</Badge>
                    <Badge tone={checkbox ? 'success' : 'danger'}>{checkbox ? 'checked' : 'unchecked'}</Badge>
                    <Badge tone={switched ? 'success' : 'danger'}>{switched ? 'on' : 'off'}</Badge>
                  </Stack>
                  <Divider />
                  <SearchBar placeholder="Global search" value={search} onChange={(event) => setSearch(event.target.value)} leadingIcon={leadingIcon} />
                </Stack>
              </Card>
            </ShowcaseSection>
          </main>
        </main>
      </div>
    </div>
  );
}