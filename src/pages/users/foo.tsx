const title: string = "techspire";

// const evenNum:number[]=[2,4,6,8,10]
const evenNum: Array<number> = [2, 4, 6, 8, 10];

let abc: number;

abc = 1;

type UserPayload = {
  id: number | string;
  name: string;
  age: number;
};
const payload: UserPayload = {
  id: "1",
  name: "techspire",
  age: 10,
};

const foo = (a: number, b: number): number => {
  return a + b;
};
foo(1, 3);
