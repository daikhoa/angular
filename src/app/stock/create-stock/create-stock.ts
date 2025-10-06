import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators,ReactiveFormsModule } from '@angular/forms';
import { Stock } from '../../model/stock';



@Component({
  selector: 'app-create-stock',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './create-stock.html',
  styleUrl: './create-stock.css'
})


export class CreateStock{
 

  stockForm: FormGroup;
  @Output() stockCreated = new EventEmitter<Stock>();
   

  constructor(private fb: FormBuilder){
    this.stockForm = this.fb.group({
      name: ['',[Validators.required, Validators.minLength(3)]],
      code: ['',[Validators.required]],
      price: ['', [Validators.required, Validators.min(1)]],
      exchange: ['Binance', Validators.required],
      confirm: [false,Validators.requiredTrue],
      
    });
  }


  get name() {return this.stockForm.get('name');}
  get code() {return this.stockForm.get('code');}
  get price() {return this.stockForm.get('price');}



  createStock() {
    if (this.stockForm.valid){
      const s = new Stock(
        this.stockForm.value.name,
        this.stockForm.value.code,
        this.stockForm.value.price,
        this.stockForm.value.price,
        this.stockForm.value.exchange
      );
      s.favorite = this.stockForm.value.favorite;
      this.stockCreated.emit(s);
      this.stockForm.reset();
    }
  }

}


