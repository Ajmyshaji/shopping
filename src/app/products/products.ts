import { Component } from '@angular/core';
import { Card } from '../card/card';
import { Api } from '../api';
@Component({
  selector: 'app-product',
  imports:[Card],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
products: any;
  constructor(private api:Api){}
  items:any[]=[];
  ngOnInit()
  {
    this.api.getProducts().then(res => this.items =res);
  }

}