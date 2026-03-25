interface Factura {
  codfac?: string;
  fecha: string;
  iva: number;
  codcli?: string;
  codven?: string;
  nom_cli?: string;
  nom_ven?: string;
}

interface Cliente {
  codcli: string;
  nombre: string;
}

interface Vendedor {
  codven: string;
  nombre: string;
}

const API_BASE = "http://localhost:3000/api";
const pageSize = 10;
let currentPage = 1;
let facturas: Factura[] = [];
let clientes: Cliente[] = [];
let vendedores: Vendedor[] = [];
let searchTerm = "";

const tableBody = document.querySelector("#tabla-body") as HTMLTableSectionElement;
const addButton = document.querySelector("#btn-nueva") as HTMLButtonElement;
const searchInput = document.querySelector("#search-input") as HTMLInputElement;
const cerrarButton = document.querySelector("#btn-cerrar") as HTMLButtonElement;
const formulario = document.querySelector("#factura-modal") as HTMLDivElement;
const formularioFactura = document.querySelector("#factura-form") as HTMLFormElement;
const codfacInput = document.querySelector("#codfac") as HTMLInputElement;
const fechaInput = document.querySelector("#fecha") as HTMLInputElement;
const ivaInput = document.querySelector("#iva") as HTMLInputElement;
const clienteSelect = document.querySelector("#selCli") as HTMLSelectElement;
const vendedorSelect = document.querySelector("#selVen") as HTMLSelectElement;
const prevPageButton = document.querySelector("#pag-prev") as HTMLButtonElement;
const nextPageButton = document.querySelector("#pag-next") as HTMLButtonElement;
const pageInfo = document.querySelector("#pag-info") as HTMLSpanElement;
const spinner = document.querySelector("#spinner") as HTMLDivElement;

document.addEventListener("DOMContentLoaded", async () => {
  // Gestion spinner
  const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  function mostrarSpinner(): void {
    spinner.classList.remove("hidden");
  }
  function ocultarSpinner(): void {
    spinner.classList.add("hidden");
  }
  // Boton Nueva factura
  addButton.onclick = () => {
    formularioFactura.reset();
    codfacInput.value = "";
    formulario.classList.remove("hidden");
  };
  // Boton cerrar formulario
  cerrarButton.onclick = () => {
    formulario.classList.add("hidden");
  };
  // Guardar factura (tanto para nueva como para editar)
  formularioFactura.onsubmit = async (e) => {
    e.preventDefault();
    await guardarFactura();
    formulario.classList.add("hidden");
    await cargarFacturas();
  };
  // [Paginación]
  prevPageButton.onclick = () => {
    if (currentPage > 1) {
      currentPage -= 1;
      pintarTabla();
    }
  };
  // [Filtro]
  searchInput.oninput = () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    currentPage = 1;
    pintarTabla();
  };

  // [Paginación]
  nextPageButton.onclick = () => {
    const totalPages = Math.ceil(getFilteredFacturas().length / pageSize);
    if (currentPage < totalPages) {
      currentPage += 1;
      pintarTabla();
    }
  };
  
  mostrarSpinner();
  await delay(1000);
  // Await para cargar datos de clientes, vendedores y facturas
  await cargarClientes();
  await cargarVendedores();
  await cargarFacturas();
  ocultarSpinner();
});

// GET /facturas (CRUD)
async function cargarFacturas(): Promise<void> {
  const response = await fetch(`${API_BASE}/orders`);
  facturas = (await response.json()) as Factura[];
  // Ordenar facturas por código (codfac) de menor a mayor
  for (let i = 0; i < facturas.length; i += 1) {
    for (let j = i + 1; j < facturas.length; j += 1) {
      const a = Number(facturas[i].codfac || 0);
      const b = Number(facturas[j].codfac || 0);
      if (b < a) {
        const tmp = facturas[i];
        facturas[i] = facturas[j];
        facturas[j] = tmp;
      }
    }
  }
  currentPage = 1;
  pintarTabla();
}
// GET /clientes (CRUD)
async function cargarClientes(): Promise<void> {
  const response = await fetch(`${API_BASE}/clientes`);
  clientes = (await response.json()) as Cliente[];
  clienteSelect.innerHTML = clientes
    .map((c) => `<option value="${c.codcli}">${c.nombre}</option>`)
    .join("");
}

// GET /vendedores (CRUD)
async function cargarVendedores(): Promise<void> {
  const response = await fetch(`${API_BASE}/vendedores`);
  vendedores = (await response.json()) as Vendedor[];
  vendedorSelect.innerHTML = vendedores
    .map((v) => `<option value="${v.codven}">${v.nombre}</option>`)
    .join("");
}

function getFilteredFacturas(): Factura[] {
  if (!searchTerm) {
    return facturas;
  }
  return facturas.filter((f) => {
    const cli = clientes.find((c) => c.codcli === f.codcli)?.nombre || "";
    const ven = vendedores.find((v) => v.codven === f.codven)?.nombre || "";
    const combined = `${f.codfac ?? ""} ${f.fecha} ${f.iva ?? ""} ${cli} ${ven}`.toLowerCase();
    return combined.includes(searchTerm);
  });
}

function pintarTabla(): void {
  tableBody.innerHTML = "";

  const filteredFacturas = getFilteredFacturas();
  let totalPages = Math.ceil(filteredFacturas.length / pageSize);
  if (totalPages < 1) {
    totalPages = 1;
  }
  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const start = (currentPage - 1) * pageSize;
  const pageFacturas = filteredFacturas.slice(start, start + pageSize);

  for (const f of pageFacturas) {
    const row = document.createElement("tr");
    let nombreCli = "";
    let nombreVen = "";
    // Para mostrar nombre cliente en vez de código
    if (f.codcli) {
      for (let i = 0; i < clientes.length; i += 1) {
        if (clientes[i].codcli === f.codcli) {
          nombreCli = clientes[i].nombre;
          i = clientes.length;
        }
      }
    }
    // Para mostrar nombre vendedor en vez de código
    if (f.codven) {
      for (let i = 0; i < vendedores.length; i += 1) {
        if (vendedores[i].codven === f.codven) {
          nombreVen = vendedores[i].nombre;
          i = vendedores.length;
        }
      }
    }
    row.innerHTML = `
      <td>${f.codfac || ""}</td>
      <td>${f.fecha || ""}</td>
      <td>${nombreCli}</td>
      <td>${nombreVen}</td>
      <td>${f.iva}%</td>
      <td>
        <button class="edit-btn">Editar</button>
        <button class="delete-btn">Borrar</button>
      </td>
    `;
    //SE PUEDE HACER ASI PERO NOSE SI DEEJARA EL ALBERT. 
    //<td>${clientes.find((c) => c.codcli === f.codcli)?.nombre}</td>
    //<td>${vendedores.find((v) => v.codven === f.codven)?.nombre}</td>
    const editBtn = row.querySelector(".edit-btn") as HTMLButtonElement;
    const deleteBtn = row.querySelector(".delete-btn") as HTMLButtonElement;

    // Modificar factura
    editBtn.addEventListener("click", () => editarFactura(f));
    
    // Borrar factura
    deleteBtn.addEventListener("click", async () => {
      if (!f.codfac) {
        return;
      }
      await borrarFactura(f.codfac);
      await cargarFacturas();
    });

    tableBody.appendChild(row);
  }

  pageInfo.textContent = `Pagina ${currentPage} de ${totalPages}`;
  prevPageButton.disabled = currentPage === 1;
  nextPageButton.disabled = currentPage === totalPages;
}

// POST o PUT /facturas (CRUD)
async function guardarFactura(): Promise<void> {
  const factura: Factura = {
    fecha: fechaInput.value,
    iva: Number(ivaInput.value),
    codcli: clienteSelect.value,
    codven: vendedorSelect.value,
  };

  const id = codfacInput.value ? String(codfacInput.value) : "";
  const url = id ? `${API_BASE}/orders/${id}` : `${API_BASE}/orders`;
  const method = id ? "PUT" : "POST";

  await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(factura),
  });
}

// DELETE /facturas (CRUD)
async function borrarFactura(id: string): Promise<void> {
  await fetch(`${API_BASE}/orders/${id}`, {
    method: "DELETE",
  });
}

function editarFactura(f: Factura): void {
  if (!f.codfac) {
    return;
  }
  codfacInput.value = String(f.codfac);
  fechaInput.value = f.fecha || "";
  ivaInput.value = String(f.iva);
  if (f.codcli) {
    clienteSelect.value = String(f.codcli);
  }
  if (f.codven) {
    vendedorSelect.value = String(f.codven);
  }
  formulario.classList.remove("hidden");
}