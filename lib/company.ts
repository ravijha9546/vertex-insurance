
import { phone } from "./campaigns";

const digits = phone.replace(/\D/g, "");

export const company = {
  name: "Vertex Insurance Solution",
  phone,
  tel: `tel:+${digits.length === 10 ? "1" : ""}${digits}`,
  email: "info@vertexinsurancesolution.com",
  address: "321Avenue, Suite 200, Dallas, TX 75201, USA",
};
