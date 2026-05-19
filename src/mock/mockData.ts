// src/mock/mockdata.ts
import { imagesBucket } from "../Resources";

export const demoChefs = [
  { id: 1, name: "Dominique Crenn", img: imagesBucket.avatar },
  { id: 2, name: "Alice Waters", img: imagesBucket.avatar },
  { id: 3, name: "Wolfgang Puck", img: imagesBucket.avatar },
  { id: 4, name: "Gordon Ramsay", img: imagesBucket.avatar },
];

export const chefMenus: Record<number, any[]> = {
  1: [
    {
      id: 101,
      name: "Chilli Baby Corn (V)",
      price: 17.99,
      img: "https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg",
      supportsWeekly: true,
      description: "Baby corn cooked with green chillies in Indo-Chinese sauce",
    },
    {
      id: 102,
      name: "Paneer Tikka Masala",
      price: 15.49,
      img: "https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg",
      supportsWeekly: true,
      description: "Paneer cooked in rich tomato gravy",
    },
  ],
  2: [
    {
      id: 201,
      name: "Spring Rolls",
      price: 11.29,
      img: "https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg",
      supportsWeekly: false,
      description: "Crispy rolls stuffed with veggies",
    },
    {
      id: 202,
      name: "Veg Hakka Noodles",
      price: 12.99,
      img: "https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg",
      supportsWeekly: true,
      description: "Stir-fried noodles with veggies",
    },
  ],
  3: [
    {
      id: 301,
      name: "Pasta Alfredo",
      price: 14.99,
      img: "https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg",
      supportsWeekly: true,
      description: "Creamy pasta with cheese sauce",
    },
  ],
  4: [
    {
      id: 401,
      name: "Fish & Chips",
      price: 18.99,
      img: "https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg",
      supportsWeekly: false,
      description: "Classic British style fish with fries",
    },
  ],
};
