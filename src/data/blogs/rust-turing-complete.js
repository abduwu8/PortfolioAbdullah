export const rustTuringCompleteBlog = {
  slug: 'understanding-turing-complete-type-systems-in-rust',
  title: 'Understanding Turing Complete Type Systems in Rust',
  content: [
    {
      type: 'paragraph',
      text: "Rust's type system is famous for being incredibly powerful and expressive. It allows us to encode complex state machines and invariants directly into the types, ensuring that [[invalid states are unrepresentable at compile time]].",
    },
    {
      type: 'paragraph',
      text: 'But did you know that [[the Rust trait system is actually Turing complete]]?',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What Does Turing Complete Mean?',
    },
    {
      type: 'paragraph',
      text: 'In computability theory, a system of data-manipulation rules is said to be Turing-complete if it can be used to [[simulate any Turing machine]]. This means it can compute any computable function, given enough time and memory.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'The Plan',
    },
    {
      type: 'paragraph',
      text: 'The most important thing for doing all this with the type system is to have a [[good understanding of recursion]]. We are going to use recursion to create a set of types that can be used to represent a set of values, datastructure like list, tuple, etc.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'The Basics',
    },
    {
      type: 'paragraph',
      text: "Let's start with the numbers, we are going to represent the numbers using types.",
    },
    {
      type: 'code',
      code: 'struct Zero;',
    },
    {
      type: 'paragraph',
      text: "No we aren't going to create a struct for every number, that would be stupid. Instead, we are going to use a recursive type to represent the numbers.",
    },
    {
      type: 'paragraph',
      text: 'What I mean is, for 1 can be written as 0 + 1, 2 can be written as 0 + 1 + 1, and so on.',
    },
    {
      type: 'code',
      code: `// we'll have to use PhantomData marker as
// we are not going to use the generic type T
struct Next<T>(std::marker::PhantomData<T>);`,
    },
    {
      type: 'paragraph',
      text: 'And now we can represent the numbers as follows:',
    },
    {
      type: 'code',
      code: `type One = Next<Zero>;
type Two = Next<One>;
type Three = Next<Two>;
// and so on`,
    },
    {
      type: 'paragraph',
      text: "Currently the Next<T> and Zero are two separate structs, we'll define a trait called Num to unify them, this crate won't do anything but it'll help us with the implementation of traits.",
    },
    {
      type: 'code',
      code: `trait Num {}

// and implement the trait for both types
impl Num for Zero {}
impl<T: Num> Num for Next<T> {}

// We're also gonna change the \`Next\` struct's
// definition to include the \`Num\` trait bound
struct Next<T: Num>(std::marker::PhantomData<T>);`,
    },
    {
      type: 'paragraph',
      text: "Ok but let's say we have a very long type chain, for example Next<Next<Next<..Next<Zero>..>>>, how do we get the actual value from this type? Surely we are not going to count the number of Next types manually. For checking the value of the type, let's define a trait called ToVal that will convert the type to a value which we can print.",
    },
    {
      type: 'code',
      code: `trait ToVal {
    const VALUE: usize;
}`,
    },
    {
      type: 'paragraph',
      text: 'Yup you guessed it, it is going to be a recursive definition. In any recursive definition, we need a base case, and this implementation the base case is Zero.',
    },
    {
      type: 'code',
      code: `impl ToVal for Zero {
    const VALUE: usize = 0;
}`,
    },
    {
      type: 'paragraph',
      text: 'And now we can implement the ToVal trait for Next<T> as follows:',
    },
    {
      type: 'code',
      code: `impl<N: ToVal> ToVal for Next<N> {
    const VALUE: usize = 1 + N::VALUE;
}`,
    },
    {
      type: 'paragraph',
      text: 'We can test that this works by running the following code:',
    },
    {
      type: 'code',
      code: `fn main() {
    type One = Next<Zero>;
    type Two = Next<One>;
    type Three = Next<Two>;

    assert_eq!(One::VALUE, 1);
    assert_eq!(Two::VALUE, 2);
    assert_eq!(Three::VALUE, 3);
}`,
    },
    {
      type: 'paragraph',
      text: "And it works! Now we're done with the basics, let's move on to the next part and define some operations which we can perform on these number types.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'Arithmetic operations',
    },
    {
      type: 'paragraph',
      text: 'For our arithmetic operations, we are going to use [[Peano Axioms]], which are a set of axioms for the natural numbers that can be used to define operations like addition, subtraction and multiplication in a recursive way.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Addition',
    },
    {
      type: 'paragraph',
      text: "Before jumping into the type system implementation, let's define the addition operation using the Peano Axioms. The addition operation is defined as follows:",
    },
    {
      type: 'paragraph',
      text: "Let's define a function S(x) = x + 1 (this is our Next struct from above).",
    },
    {
      type: 'paragraph',
      text: 'Our base cases are going to be:',
    },
    {
      type: 'pre',
      text: `a + 0 = a                    (1)
a + S(b) = S(a + b)          (2)`,
    },
    {
      type: 'paragraph',
      text: 'Which is fairly obvious, as addition is commutative, that means, a + (b + 1) is same as (a + b) + 1. We did the same thing above.',
    },
    {
      type: 'paragraph',
      text: "Let's try to create a recursive definition for simple examples first:",
    },
    {
      type: 'pre',
      text: `a + 1 = a + S(0) = S(a + 0) = S(a)           using (1) and (2)   (3)
a + 2 = a + S(1) = S(a + 1) = S(S(a))          using (2) and (3)   (4)
a + 3 = a + S(2) = S(a + 2) = S(S(S(a)))       using (2) and (4)   (5)`,
    },
    {
      type: 'paragraph',
      text: 'Now we can see a pattern here, we can generalize this for a + n as follows:',
    },
    {
      type: 'pre',
      text: `a + n = S(a + S(n - 1)) = S(S(S(...S(a)...)))
        where S is applied n times`,
    },
    {
      type: 'paragraph',
      text: "Here's another example to help you understand, let's try to use our recursive definition to find 10 + 4:",
    },
    {
      type: 'pre',
      text: `10 + 4 = 10 + S(3) = S(10 + 3)
       = S(10 + S(2)) = S(S(10 + 2))
       = S(S(10 + S(1))) = S(S(S(10 + 1)))
       = S(S(S(10 + S(0)))) = S(S(S(S(10 + 0))))
       = S(S(S(S(10)))) = 10 + 1 + 1 + 1 + 1 = 14`,
    },
    {
      type: 'paragraph',
      text: "With that understanding, we're ready to implement the addition operation in Rust's type system. Let's start by defining a trait called PeanoAdd that will represent the addition operation.",
    },
    {
      type: 'code',
      code: `trait PeanoAdd<Rhs: Num> {
    type Output: Num;
}`,
    },
    {
      type: 'paragraph',
      text: 'Base case:',
    },
    {
      type: 'code',
      code: `// N + 0 = N
impl<N: Num> PeanoAdd<Zero> for N {
    type Output = N;
}`,
    },
    {
      type: 'paragraph',
      text: 'Next, we generalize the addition operation for Next<T> as follows:',
    },
    {
      type: 'code',
      code: `// N + Next<M> = Next<N + Next<M - 1>>
impl<N, M> PeanoAdd<Next<M>> for N
where
    N: Num + PeanoAdd<M>,
    M: Num,
{
    type Output = Next<<N as PeanoAdd<M>>::Output>;
}`,
    },
    {
      type: 'paragraph',
      text: "Notice that we're doing <N as PeanoAdd<M>> but our trait is PeanoAdd<Next<M>> what this means is we're basically doing M - 1, which we can't do directly in Rust system",
    },
    {
      type: 'paragraph',
      text: 'We can test our addition operation by running the following code:',
    },
    {
      type: 'code',
      code: `type _0 = Zero;
type _1 = Next<_0>;
type _2 = Next<_1>;
type _3 = Next<_2>;
type _4 = Next<_3>;
type _5 = Next<_4>;
type _6 = Next<_5>;
type _7 = Next<_6>;
type _8 = Next<_7>;
type _9 = Next<_8>;

fn main() {
    assert_eq!(<_5 as PeanoAdd<_6>>::Output::VALUE, _9::VALUE);

    // Remember \`::VALUE\` comes from the \`ToValue\` trait
}`,
    },
    {
      type: 'paragraph',
      text: "If you're wondering how this recursive definition will actually work, I've got you covered.",
    },
    {
      type: 'paragraph',
      text: "Let's say we have two numbers:",
    },
    {
      type: 'code',
      code: `type A = Next<Next<Next< ... Zero ... >>> // Next<...> applied A times
type B = Next<Next<Next< ... Zero ... >>> // Next<...> applied B times`,
    },
    {
      type: 'paragraph',
      text: 'Now our addition will look like this:',
    },
    {
      type: 'code',
      code: 'type Result = <A as PeanoAdd<B>>::Output;',
    },
    {
      type: 'paragraph',
      text: "I'll use a notation to simplify the type chain Next<Next<Next<Zero>>> - 1 will be equivalent to Next<Next<Zero>>",
    },
    {
      type: 'paragraph',
      text: "Ok we're ready to expand our addition operation step by step.",
    },
    {
      type: 'pre',
      text: `<A as PeanoAdd<B>>::Output = Next<A as PeanoAdd<B - 1>>
<A as Add<Next<B - 1>>::Output = Next<A as Add<Next<B - 2>>>
<A as Add<Next<B - 2>>::Output = Next<A as Add<Next<B - 3>>>
<A as Add<Next<B - 3>>::Output = Next<A as Add<Next<B - 4>>>
   .
   . repeated B times
   .
<A as Add<Next<Zero>>::Output = Next<A as Add<Zero>>
<A as Add<Zero>>::Output = Next<A as Add<Zero>>
// this is our base case, its value is A itself

// now when you unwind the stack, you get
<A as Add<Next<One>>::Output = Next<A>
<A as Add<Next<Two>>::Output = Next<Next<A>>
<A as Add<Next<Three>>::Output = Next<Next<Next<A>>>
   .
   . repeated B times
   .
<A as Add<Next<B - 1>>::Output = Next<Next<Next<... A ...>
                                     ^^^^^^^^^^^^^^^^^^^^^
                                     |
                             applied B times

// and finally we get
<A as Add<B>::Output = Next<Next<Next<... A ...>`,
    },
    {
      type: 'paragraph',
      text: "You can skip the above explanation if you understand the mathematical definition of addition that we defined above, but I think it is important to understand how the recursion works in Rust's type system. And you should be able to [[dry run the type system code in your head]] because that's the only way to debug your code.",
    },
    {
      type: 'heading',
      level: 3,
      text: 'Subtraction',
    },
    {
      type: 'paragraph',
      text: "Subtraction kinda the same as addition but instead of adding 1, we'll keep subtracting 1 from both of the terms until one of them becomes 0. Here's what i mean: Let's take an example of 5 - 3:",
    },
    {
      type: 'pre',
      text: `5 - 3 = S(S(S(S(S(0))))) - S(S(S(0)))
      = S(S(S(S(0)))) - S(S(0))
      = S(S(S(0))) - S(0)
      = S(S(0)) - 0
      = S(S(0))
      = 2`,
    },
    {
      type: 'paragraph',
      text: "As you can see we're basically removing the S function from both terms until the right term becomes 0, and if we reach 0 for left term first, we'll have a negative number which is a problem as we don't really have a way to deal with.",
    },
    {
      type: 'paragraph',
      text: "Since I already explained the concept above, i'll jump straight into the code:",
    },
    {
      type: 'paragraph',
      text: 'The trait:',
    },
    {
      type: 'code',
      code: `trait PeanoSub<N: Num> {
    type Output: Num;
}`,
    },
    {
      type: 'paragraph',
      text: 'Base case',
    },
    {
      type: 'code',
      code: `// N - 0 = N
impl<N: Num> PeanoSub<Zero> for N {
    type Output = N;
}`,
    },
    {
      type: 'paragraph',
      text: 'Recursive definition:',
    },
    {
      type: 'code',
      code: `// Next<N> - Next<M> = N - M
impl<N, M> PeanoSub<Next<M>> for Next<N>
where
    N: Num + PeanoSub<M>,
    M: Num,
{
    type Output = <N as PeanoSub<M>>::Output;
}`,
    },
    {
      type: 'paragraph',
      text: 'You can see the similarity, the implementation is defined on Next<M> and Next<N>, so using N and M in the recursive definition is same as converting S(a) -> a.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Multiplication',
    },
    {
      type: 'paragraph',
      text: "[[Multiplication is kinda the hardest thing to figure]], it took me a while to come up with a recursive definition that would work with rust's type system, here it is:",
    },
    {
      type: 'paragraph',
      text: "Here's the definition:",
    },
    {
      type: 'pre',
      text: `a × n = a + (a × (n - 1))
a × 0 = 0                                              (6)`,
    },
    {
      type: 'paragraph',
      text: "Here's how it looks like:",
    },
    {
      type: 'pre',
      text: `a × b     = a + (a × (b - 1))
a × (b-1) = a + (a × (b - 2))
a × (b-2) = a + (a × (b - 3))
a × (b-3) = a + (a × (b - 4))
   ⋮
a × 3     = a + (a × 2)
a × 2     = a + (a × 1)
a × 1     = a + (a × 0)
a × 0     = 0`,
    },
    {
      type: 'paragraph',
      text: 'Now we unwind the stack:',
    },
    {
      type: 'pre',
      text: `a × 1 = a
a × 2 = a + a
a × 3 = a + a + a
a × 4 = a + a + a + a
   ⋮
a × b = a + a + ... + a   (b terms)`,
    },
    {
      type: 'paragraph',
      text: "Here's an example, let's try to calculate 5 * 6:",
    },
    {
      type: 'pre',
      text: `5 × 6 = 5 + (5 × 5)
      = 5 + 5 + (5 × 4)
      = 5 + 5 + 5 + (5 × 3)
      = 5 + 5 + 5 + 5 + 5 (× 2)
      = 5 + 5 + 5 + 5 + 5 + 5 (× 1)
      = 5 + 5 + 5 + 5 + 5 + 5
      = 30`,
    },
    {
      type: 'paragraph',
      text: "Now let's implement this in rust",
    },
    {
      type: 'paragraph',
      text: 'The trait:',
    },
    {
      type: 'code',
      code: `trait PeanoMul<N: Num> {
    type Output: Num;
}`,
    },
    {
      type: 'paragraph',
      text: 'Base case:',
    },
    {
      type: 'code',
      code: `// N * 0 = 0
impl<N: Num> PeanoMul<Zero> for N {
    type Output = Zero;
}`,
    },
    {
      type: 'paragraph',
      text: 'Recursive definition:',
    },
    {
      type: 'code',
      code: `impl<N, M> PeanoMul<Next<M>> for N
where
    N: Num + PeanoMul<M> + PeanoAdd<<N as PeanoMul<M>>::Output>,
    M: Num,
    <N as PeanoMul<M>>::Output: Num,
{
    type Output = <
        N as PeanoAdd< // N +
            <N as PeanoMul<M> // N * (M - 1)
        >::Output>
    >::Output;
}`,
    },
    {
      type: 'paragraph',
      text: 'And now we can use it like the following:',
    },
    {
      type: 'code',
      code: `fn main() {
    type Product = <_3 as PeanoMul<_3>>::Output;

    assert_eq!(Product::VALUE, _9::VALUE);
}`,
    },
  ],
}
