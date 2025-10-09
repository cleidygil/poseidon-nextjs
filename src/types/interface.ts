export interface CreateClientData {
  name: string
  phone: string
  address: string
  status_id: number
  client_type: string
  days_service: string | any
  tariff_id: string,
  user_id?: string
}

export interface TariffData{
  name: string
  cost:number
  description:string
  status_id: string
}