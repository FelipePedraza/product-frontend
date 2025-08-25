import { Injectable } from '@angular/core';
import { delay, Observable, of, throwError } from 'rxjs';
import { Producto } from '../models/producto';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  constructor(private http: HttpClient) { }

  getProductos(): Observable<Producto[]> {

    return this.http.get<Producto[]>('http://localhost:8080/api/productos')
  
    //return throwError(() => new Error('Error al obtener los productos')).pipe(delay(3000));
  }
}