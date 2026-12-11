function add(a: number, b: number): number {
  return a + b;
}

console.log(add(5, 10));
//console.log(add("5", 10));

/*  a:number, b:number is a type annotation. 
 It tells TypeScript that the parameters a and b must be of type number.
  If you try to pass a value of a different type, TypeScript will give you an error. */