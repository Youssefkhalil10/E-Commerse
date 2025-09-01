import { nanoid } from 'nanoid'

import l1 from './../assets/images/Labtop1.jpg'
import l2 from './../assets/images/Labtop2.jpg'
import l3 from './../assets/images/Labtop3.jpg'
import l4 from './../assets/images/Labtop4.jpg'

const laptops = [
    {
    id: nanoid(),
    name: 'Dell G15-5520',
    category: 'Laptop',
    color: 'Black',
    price: '15000',
    image: l1
    },
  {
    id: nanoid(),
    name: 'HP Pavilion 15',
    category: 'Laptop',
    color: 'Silver',
    price: '18000',
    image: l2
  },
  {
    id: nanoid(),
    name: 'Lenovo Legion 5',
    category: 'Laptop',
    color: 'Grey',
    price: '20000',
    image: l3
  },
  {
    id: nanoid(),
    name: 'Lenovo Legion 5',
    category: 'Laptop',
    color: 'Grey',
    price: '20000',
    image: l4
  },
]

import e1 from './../assets/images/Earbuds.avif'
import e2 from './../assets/images/Earbuds.jpg'
import e3 from './../assets/images/Earbuds1.jpg'
import e4 from './../assets/images/Earbuds2.jpg'
import e5 from './../assets/images/Earbuds3.jpg'

const earbuds = [
    {
    id: nanoid(),
    name: 'AirPods Pro',
    category: 'Earbuds',
    color: 'White',
    price: '2500',
    image: e1
    },
    {
    id: nanoid(),
    name: 'AirPods Pro',
    category: 'Earbuds',
    color: 'White',
    price: '2500',
    image: e2
    },
    {
    id: nanoid(),
    name: 'AirPods Pro',
    category: 'Earbuds',
    color: 'White',
    price: '2500',
    image: e3
    },
    {
    id: nanoid(),
    name: 'AirPods Pro',
    category: 'Earbuds',
    color: 'White',
    price: '2500',
    image: e4
    },
    {
    id: nanoid(),
    name: 'AirPods Pro',
    category: 'Earbuds',
    color: 'White',
    price: '2500',
    image: e5
    },
    
]

import p1 from './../assets/images/phone1.jpg'
import p2 from './../assets/images/phone2.jpg'
import p3 from './../assets/images/phone3.jpg'
import p4 from './../assets/images/phone4.jpg'
import p5 from './../assets/images/phone5.jpg'

const phones = [
    {
    id: nanoid(),
    name: 'iPhone 14',
    category: 'Phone',
    color: 'Blue',
    price: '22000',
    image: p1
    },
    {
    id: nanoid(),
    name: 'iPhone 14',
    category: 'Phone',
    color: 'Blue',
    price: '22000',
    image: p2
    },
    {
    id: nanoid(),
    name: 'iPhone 14',
    category: 'Phone',
    color: 'Blue',
    price: '22000',
    image: p3
    },
    {
    id: nanoid(),
    name: 'iPhone 14',
    category: 'Phone',
    color: 'Blue',
    price: '22000',
    image: p4
    },
    {
    id: nanoid(),
    name: 'iPhone 14',
    category: 'Phone',
    color: 'Blue',
    price: '22000',
    image: p5
    },
]

export const products = [...laptops, ...earbuds, ...phones]


import w1 from './../assets/images/smartwatch1.jpg'
import w2 from './../assets/images/smartwatch2.jpg'
import w3 from './../assets/images/smartwatch3.jpg'
import w4 from './../assets/images/smartwatch4.jpg'
import w5 from './../assets/images/logo4.png'
const smartwatch=[
    {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: w1
    },
    {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: w2
    },
    {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: w3
    },
    {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: w4
    },
    {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: w5
    },

]

export const products2 =[...smartwatch]

import watch1 from './../assets/images/1.jpg'
import watch2 from './../assets/images/2.jpg'
import watch3 from './../assets/images/3.jpg'
import watch4 from './../assets/images/4.jpg'
import watch5 from './../assets/images/5.jpg'
import watch6 from './../assets/images/6.jpg'
import watch7 from './../assets/images/7.jpg'
import watch8 from './../assets/images/8.jpg'
const watch = [
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch1
  },
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch2
  },
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch3
  },
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch4
  },
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch5
  },
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch6
  },
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch7
  },
  {
    id: nanoid(),
    name: 'Watch',
    category: 'Smart Watch',
    color: 'gray',
    price: '200',
    image: watch8
  },
]

export const products3 = [...watch]