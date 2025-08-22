export interface Response<T> {
  status: string,
  message: string,
  type?: string,
  data: T,
}