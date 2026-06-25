interface Reserva {
  numeroReserva: string;
  nombreHuesped: string;
  tipoHabitacion: "simple" | "doble" | "suite";
  fechaIngreso: string;
  fechaSalida: string;
  temporada: "alta" | "baja";
  tipoHuesped: "regular" | "vip" | "corporativo";
  serviciosAdicionales: string[];
}

interface ReporteReserva {
  numeroReserva: string;
  nombreHuesped: string;
  tipoHabitacion: string;
  diasEstadia: number;
  costoBase: number;
  costoServicios: number;
  descuento: number;
  costoTotal: number;
}

function calcularDiasEstadia(fechaIngreso: string, fechaSalida: string): number {
  const ingreso = new Date(fechaIngreso);
  const salida = new Date(fechaSalida);
  const diferencia = salida.getTime() - ingreso.getTime();
  return diferencia / (1000 * 60 * 60 * 24);
}

function calcularCostoBase(tipoHabitacion: string, temporada: string, dias: number): number {
  const precios = {
    alta: { simple: 120, doble: 180, suite: 350 },
    baja: { simple: 80, doble: 120, suite: 250 }
  };

  return precios[temporada as "alta" | "baja"][tipoHabitacion as "simple" | "doble" | "suite"] * dias;
}

function calcularCostoServicios(servicios: string[], dias: number): number {
  const precios: Record<string, number> = {
    desayuno: 25,
    wifi: 10,
    spa: 50,
    estacionamiento: 15,
    lavanderia: 20
  };

  let total = 0;

  for (const servicio of servicios) {
    total += (precios[servicio] || 0) * dias;
  }

  return total;
}

function calcularDescuento(costoBase: number, costoServicios: number, tipoHuesped: string): number {
  const subtotal = costoBase + costoServicios;

  switch (tipoHuesped) {
    case "vip":
      return subtotal * 0.15;
    case "corporativo":
      return subtotal * 0.10;
    default:
      return 0;
  }
}

function procesarReservas(reservas: Reserva[]): ReporteReserva[] {
  return reservas.map((reserva) => {
    const dias = calcularDiasEstadia(reserva.fechaIngreso, reserva.fechaSalida);
    const costoBase = calcularCostoBase(reserva.tipoHabitacion, reserva.temporada, dias);
    const costoServicios = calcularCostoServicios(reserva.serviciosAdicionales, dias);
    const descuento = calcularDescuento(costoBase, costoServicios, reserva.tipoHuesped);
    const costoTotal = costoBase + costoServicios - descuento;

    return {
      numeroReserva: reserva.numeroReserva,
      nombreHuesped: reserva.nombreHuesped,
      tipoHabitacion: reserva.tipoHabitacion,
      diasEstadia: dias,
      costoBase,
      costoServicios,
      descuento,
      costoTotal
    };
  });
}

const reservasHotel: Reserva[] = [
  {
    numeroReserva: "#001",
    nombreHuesped: "Ana Garcia",
    tipoHabitacion: "suite",
    fechaIngreso: "2024-07-15",
    fechaSalida: "2024-07-18",
    temporada: "alta",
    tipoHuesped: "vip",
    serviciosAdicionales: ["desayuno", "spa", "wifi"]
  },
  {
    numeroReserva: "#002",
    nombreHuesped: "Carlos Lopez",
    tipoHabitacion: "doble",
    fechaIngreso: "2024-09-10",
    fechaSalida: "2024-09-13",
    temporada: "baja",
    tipoHuesped: "corporativo",
    serviciosAdicionales: ["desayuno", "wifi", "estacionamiento"]
  },
  {
    numeroReserva: "#003",
    nombreHuesped: "Maria Rodriguez",
    tipoHabitacion: "simple",
    fechaIngreso: "2024-08-20",
    fechaSalida: "2024-08-22",
    temporada: "alta",
    tipoHuesped: "regular",
    serviciosAdicionales: ["wifi"]
  },
  {
    numeroReserva: "#004",
    nombreHuesped: "Juan Perez",
    tipoHabitacion: "doble",
    fechaIngreso: "2024-06-01",
    fechaSalida: "2024-06-07",
    temporada: "baja",
    tipoHuesped: "vip",
    serviciosAdicionales: ["desayuno", "wifi", "lavanderia", "estacionamiento"]
  }
];

const reportes = procesarReservas(reservasHotel);

console.log("=======================================");
console.log("REPORTE DE RESERVAS HOTEL");
console.log("=======================================");

let ingresosTotales = 0;
const estadisticas: Record<string, number> = { simple: 0, doble: 0, suite: 0 };

reportes.forEach((r) => {
  ingresosTotales += r.costoTotal;
  estadisticas[r.tipoHabitacion]++;

  console.log(`\nReserva ${r.numeroReserva}`);
  console.log(`Huesped: ${r.nombreHuesped}`);
  console.log(`Habitacion: ${r.tipoHabitacion}`);
  console.log(`Estadia: ${r.diasEstadia} dias`);
  console.log(`Costo base: $${r.costoBase.toFixed(2)}`);
  console.log(`Servicios: $${r.costoServicios.toFixed(2)}`);
  console.log(`Descuento: $${r.descuento.toFixed(2)}`);
  console.log(`TOTAL: $${r.costoTotal.toFixed(2)}`);
});

console.log("\n=======================================");
console.log(`INGRESOS TOTALES: $${ingresosTotales.toFixed(2)}`);
console.log(`RESERVAS PROCESADAS: ${reportes.length}`);
console.log("Habitaciones:");
console.log(`Simple: ${estadisticas.simple}`);
console.log(`Doble: ${estadisticas.doble}`);
console.log(`Suite: ${estadisticas.suite}`);
console.log("=======================================");
