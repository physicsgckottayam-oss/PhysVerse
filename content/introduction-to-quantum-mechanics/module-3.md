---
course: Introduction to Quantum Mechanics
module: 3
title: Vector Spaces
---

# Module 3: Vector Spaces

In the preceding modules, a quantum state was represented by a wavefunction. A wavefunction can be added to another wavefunction and multiplied by a complex constant. These operations are the same as the basic operations on vectors. Quantum mechanics therefore uses a mathematical description in which states are represented by vectors and physical quantities are represented by operators acting on them.

The essential properties of vectors and matrices are recalled here in the notation used in quantum mechanics. The same ideas will be extended to Hilbert spaces in the next module.

## 3.1 Vectors

### Vector space

A vector space is a set of objects called vectors, in which vector addition and multiplication by scalars are defined and satisfy the usual laws of vector algebra. In particular, the sum of two vectors and any scalar multiple of a vector must belong to the same space.

In quantum mechanics, the scalars are generally complex numbers. A vector need not represent a displacement in ordinary three-dimensional space. It may represent an ordered set of complex numbers or a function.

For example, the set of all two-component complex column vectors forms a vector space, denoted by $\mathbb C^2$. If

$$
\mathbf u=\begin{pmatrix}1\\i\end{pmatrix},\qquad \mathbf v=\begin{pmatrix}2\\1\end{pmatrix},
$$

then

$$
\mathbf u+\mathbf v=\begin{pmatrix}3\\1+i\end{pmatrix},\qquad 2\mathbf u=\begin{pmatrix}2\\2i\end{pmatrix}.
$$

Both results are again vectors in $\mathbb C^2$.

### Dirac notation

In quantum mechanics, a vector is often written as $|\psi\rangle$. This symbol is called a **ket**. The label $\psi$ identifies the vector. A linear combination of two kets is written as

$$
|\chi\rangle=a|\psi\rangle+b|\phi\rangle.\tag{1}
$$

Here $a$ and $b$ are complex numbers. The corresponding bra, denoted by $\langle\psi|$, will be introduced when discussing the inner product.

The ket notation is independent of the choice of coordinates or basis. When a basis is chosen, the ket may be represented by a column of components.

### Linear independence, basis and dimension

A set of vectors $|e_1\rangle,\ldots,|e_n\rangle$ is linearly independent if the equation

$$
a_1|e_1\rangle+a_2|e_2\rangle+\cdots+a_n|e_n\rangle=0
$$

is satisfied only when all the coefficients are zero. A linearly independent set that spans the space is called a basis. Every vector in the space can be expressed uniquely as a linear combination of the basis vectors.

$$
\boxed{|\psi\rangle=\sum_{j=1}^{n}c_j|e_j\rangle.}\tag{2}
$$

The numbers $c_j$ are called the components of the vector in this basis. The number of vectors in a basis of a finite-dimensional space is its dimension.

For $\mathbb C^2$, a convenient basis is

$$
|e_1\rangle=\begin{pmatrix}1\\0\end{pmatrix},\qquad |e_2\rangle=\begin{pmatrix}0\\1\end{pmatrix}.
$$

For example,

$$
|\psi\rangle=\begin{pmatrix}2\\-i\end{pmatrix}=2|e_1\rangle-i|e_2\rangle.
$$

The components depend on the chosen basis, but the vector itself does not change when it is represented in a different basis.

## 3.2 Inner products

The ordinary scalar product of real vectors allows us to define length and perpendicularity. Its generalisation to complex vector spaces is called the inner product.

### Bra and ket

If a ket is represented by the column vector

$$
|\psi\rangle=\begin{pmatrix}c_1\\c_2\\\vdots\\c_n\end{pmatrix},
$$

its corresponding bra is represented by the conjugate transpose of that column:

$$
\langle\psi|=(c_1^*,c_2^*,\ldots,c_n^*).\tag{3}
$$

The star denotes complex conjugation. For instance, the bra corresponding to $(1,i)^T$ is $(1,-i)$.

The inner product of two vectors is written as $\langle\phi|\psi\rangle$. If the components of $|\phi\rangle$ and $|\psi\rangle$ in an orthonormal basis are $b_j$ and $c_j$, respectively, then

$$
\boxed{\langle\phi|\psi\rangle=\sum_{j=1}^n b_j^*c_j.}\tag{4}
$$

The result is a scalar, which may be complex. The inner product is conjugate-linear in its first vector and linear in its second vector.

The important properties are

$$
\langle\phi|\psi\rangle=\langle\psi|\phi\rangle^*,
$$

$$
\langle\phi|a\psi+b\chi\rangle=a\langle\phi|\psi\rangle+b\langle\phi|\chi\rangle,
$$

$$
\langle a\phi+b\chi|\psi\rangle=a^*\langle\phi|\psi\rangle+b^*\langle\chi|\psi\rangle.
$$

Also, $\langle\psi|\psi\rangle\geq0$, and it is zero only for the zero vector. Complex conjugation is essential to make this last property possible.

### Norm and normalisation

The norm of a vector is defined as

$$
\boxed{\|\psi\|=\sqrt{\langle\psi|\psi\rangle}.}\tag{5}
$$

A vector is normalised if its norm is unity. A nonzero vector can be normalised by dividing it by its norm:

$$
|\psi_N\rangle=\frac{|\psi\rangle}{\sqrt{\langle\psi|\psi\rangle}}.\tag{6}
$$

Quantum states describing a particle with total probability one are represented by normalised vectors.

### Worked example

Normalise the vector $|\psi\rangle=(1,2i)^T$.

$$
\langle\psi|\psi\rangle=(1,-2i)\begin{pmatrix}1\\2i\end{pmatrix}=1+4=5.
$$

Thus its norm is $\sqrt5$. The normalised vector is

$$
\boxed{|\psi_N\rangle=\frac1{\sqrt5}\begin{pmatrix}1\\2i\end{pmatrix}.}
$$

### Orthogonality and orthonormal basis

Two vectors are orthogonal if their inner product is zero:

$$
\langle\phi|\psi\rangle=0.\tag{7}
$$

A set of mutually orthogonal vectors of unit norm is called an orthonormal set. For an orthonormal basis,

$$
\boxed{\langle e_i|e_j\rangle=\delta_{ij},}\tag{8}
$$

where the Kronecker delta $\delta_{ij}$ is one if $i=j$ and zero otherwise.

If $|\psi\rangle=\sum_jc_j|e_j\rangle$, multiply by the bra $\langle e_i|$ on the left:

$$
\langle e_i|\psi\rangle=\sum_jc_j\langle e_i|e_j\rangle=\sum_jc_j\delta_{ij}.
$$

Only the term with $j=i$ remains. Therefore,

$$
\boxed{c_i=\langle e_i|\psi\rangle.}\tag{9}
$$

This result gives the component of a vector along an orthonormal basis vector. It is also important in finding quantum mechanical probability amplitudes.

<figure>
<svg viewBox="0 0 380 250" width="380" style="max-width:100%;height:auto" role="img" aria-label="Components of a vector in a real orthonormal basis" fill="none" stroke="currentColor" stroke-width="1.6" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="62" y1="210" x2="338" y2="210" /><polygon points="338,210 330.98,213.84 330.98,206.16" fill="currentColor" stroke="none"/><line x1="62" y1="210" x2="62" y2="20" /><polygon points="62,20 65.84,27.02 58.16,27.02" fill="currentColor" stroke="none"/><line x1="62" y1="210" x2="263" y2="60" stroke-width="2.4"/><polygon points="263,60 259.67,67.27 255.08,61.13" fill="currentColor" stroke="none"/><line x1="263" y1="60" x2="263" y2="210" stroke-dasharray="5 4"/><line x1="263" y1="60" x2="62" y2="60" stroke-dasharray="5 4"/><text x="46" y="229" text-anchor="start" fill="currentColor" stroke="none" font-size="14">O</text><text x="325" y="234" text-anchor="start" fill="currentColor" stroke="none" font-size="14">e₁</text><text x="29" y="29" text-anchor="start" fill="currentColor" stroke="none" font-size="14">e₂</text><text x="273" y="54" text-anchor="start" fill="currentColor" stroke="none" font-size="14">ψ</text><text x="160" y="231" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">c₁</text><text x="48" y="140" text-anchor="end" fill="currentColor" stroke="none" font-size="14">c₂</text><text x="200" y="15" text-anchor="middle" fill="currentColor" stroke="none" font-size="13">Real two-dimensional example</text><path d="M251 210 L251 198 L263 198"/></svg>
<figcaption>Fig. 1. Components of a vector along two orthonormal basis vectors, illustrated in a real two-dimensional space. In the complex case the components are obtained using the inner product in equation (9).</figcaption>
</figure>

Using orthonormality, the norm of the expansion becomes

$$
\begin{aligned}
\langle\psi|\psi\rangle&=\sum_{i,j}c_i^*c_j\langle e_i|e_j\rangle\\
&=\sum_j|c_j|^2.
\end{aligned}
$$

For a normalised vector,

$$
\boxed{\sum_j|c_j|^2=1.}\tag{10}
$$

### Cauchy–Schwarz inequality

For any two vectors in an inner product space, the Cauchy–Schwarz inequality is

$$
\boxed{|\langle\phi|\psi\rangle|^2\leq\langle\phi|\phi\rangle\langle\psi|\psi\rangle.}\tag{11}
$$

Equality holds when the two vectors are linearly dependent. This standard inequality will be used in deriving the generalised uncertainty principle.

### Worked example

Show that $|u\rangle=(1,i)^T/\sqrt2$ and $|v\rangle=(1,-i)^T/\sqrt2$ form an orthonormal basis of $\mathbb C^2$. Find the components of $|\psi\rangle=(1,0)^T$ in this basis.

The norm squared of each vector is $(1+1)/2=1$. Their inner product is

$$
\langle u|v\rangle=\frac12(1,-i)\begin{pmatrix}1\\-i\end{pmatrix}=\frac12(1-1)=0.
$$

They are two independent vectors in a two-dimensional space, so they form a basis. The components of $|\psi\rangle$ are

$$
c_u=\langle u|\psi\rangle=\frac1{\sqrt2},\qquad c_v=\langle v|\psi\rangle=\frac1{\sqrt2}.
$$

Hence

$$
\boxed{|\psi\rangle=\frac{|u\rangle+|v\rangle}{\sqrt2}.}
$$

## 3.3 Linear transformations

### Linear operator

A transformation is a rule that maps a vector into another vector. A transformation $\hat A$ is linear if it satisfies

$$
\boxed{\hat A(a|u\rangle+b|v\rangle)=a\hat A|u\rangle+b\hat A|v\rangle.}\tag{12}
$$

A linear transformation that acts on vectors in a space and maps them into the same space is commonly called a linear operator on that space. The hat distinguishes an operator from an ordinary scalar.

For example, the rule $\hat A(x,y)^T=(2x+y,x)^T$ is linear. The rule $(x,y)^T\mapsto(x^2,y)^T$ is not linear, since multiplication of the input by two does not generally multiply the output by two.

### Matrix representation

Once an orthonormal basis is chosen, a linear operator on a finite-dimensional vector space can be represented by a matrix. The $j$th column of the matrix contains the components of $\hat A|e_j\rangle$.

Write

$$
\hat A|e_j\rangle=\sum_i A_{ij}|e_i\rangle.
$$

Multiplying by $\langle e_k|$ on the left gives $A_{kj}=\langle e_k|\hat A|e_j\rangle$. Thus the matrix elements are

$$
\boxed{A_{ij}=\langle e_i|\hat A|e_j\rangle.}\tag{13}
$$

If $|\psi\rangle=\sum_j c_j|e_j\rangle$, linearity gives

$$
\hat A|\psi\rangle=\sum_j c_j\hat A|e_j\rangle=\sum_i\left(\sum_j A_{ij}c_j\right)|e_i\rangle.
$$

The components of the transformed vector are therefore

$$
\boxed{c'_i=\sum_j A_{ij}c_j.}\tag{14}
$$

This is the familiar rule of matrix multiplication. The operator is independent of the basis used to represent it, although its matrix changes when the basis changes.

**Example.** If

$$
A=\begin{pmatrix}2&1\\1&0\end{pmatrix},\qquad |\psi\rangle=\begin{pmatrix}1\\i\end{pmatrix},
$$

then

$$
\hat A|\psi\rangle=\begin{pmatrix}2+i\\1\end{pmatrix}.
$$

### Addition, multiplication and identity operator

The sum of two linear operators is defined by $(\hat A+\hat B)|\psi\rangle=\hat A|\psi\rangle+\hat B|\psi\rangle$. Their product means successive application:

$$
(\hat A\hat B)|\psi\rangle=\hat A(\hat B|\psi\rangle).\tag{15}
$$

The operator on the right acts first. The identity operator $\hat I$ leaves every vector unchanged:

$$
\hat I|\psi\rangle=|\psi\rangle.
$$

In a finite orthonormal basis, its matrix is the identity matrix.

### Commutator

The result of applying two operators may depend on their order. The commutator of $\hat A$ and $\hat B$ is defined as

$$
\boxed{[\hat A,\hat B]=\hat A\hat B-\hat B\hat A.}\tag{16}
$$

If $[\hat A,\hat B]=0$, the operators commute. Otherwise, they do not commute. Commutators are important in quantum mechanics because they are related to the simultaneous measurement of physical quantities.

### Worked example

Calculate the commutator of the two matrices

$$
A=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad B=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

Multiplication in the two possible orders gives

$$
AB=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad BA=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

Therefore,

$$
\boxed{[A,B]=\begin{pmatrix}0&-2\\2&0\end{pmatrix}\ne0.}
$$

The two operators do not commute.

### Adjoint of an operator

The adjoint of an operator $\hat A$ is denoted by $\hat A^\dagger$. It is defined by the relation

$$
\boxed{\langle\phi|\hat A\psi\rangle=\langle\hat A^\dagger\phi|\psi\rangle.}\tag{17}
$$

Here $|\hat A\psi\rangle$ means the vector obtained by applying $\hat A$ to $|\psi\rangle$. In an orthonormal basis, the matrix of the adjoint is the conjugate transpose of the matrix of the operator:

$$
A^\dagger=(A^*)^T.
$$

The following standard rules will be useful:

$$
(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger,\qquad (a\hat A)^\dagger=a^*\hat A^\dagger.
$$

Notice that taking the adjoint of a product reverses the order of its factors.

## 3.4 Eigenvectors and eigenvalues

When a linear operator acts on a vector, the resulting vector generally has a different direction in the vector space. Some special nonzero vectors are changed only by multiplication by a scalar.

A nonzero vector $|a\rangle$ is an eigenvector of an operator $\hat A$ if

$$
\boxed{\hat A|a\rangle=a|a\rangle.}\tag{18}
$$

The scalar $a$ is the corresponding eigenvalue. For a matrix $A$, the eigenvalues are obtained from the characteristic equation

$$
\det(A-aI)=0.\tag{19}
$$

For each eigenvalue, a nonzero solution of $(A-aI)|a\rangle=0$ gives the corresponding eigenvector. Its norm can then be made unity.

### Worked example

Determine the eigenvalues and normalised eigenvectors of

$$
A=\begin{pmatrix}2&1\\1&2\end{pmatrix}.
$$

The characteristic equation is

$$
\begin{vmatrix}2-a&1\\1&2-a\end{vmatrix}=0.
$$

Expanding,

$$
(2-a)^2-1=0.
$$

Therefore $2-a=\pm1$, giving $a=1$ or $a=3$.

For $a=3$, the equation $-x+y=0$ gives $y=x$. A normalised eigenvector is

$$
|a_+\rangle=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}.
$$

For $a=1$, the equation $x+y=0$ gives $y=-x$. A normalised eigenvector is

$$
|a_-\rangle=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}.
$$

The eigenvectors are mutually orthogonal. The same vector space can therefore be described using this eigenvector basis instead of the original component basis.

### Degeneracy

An eigenvalue is called degenerate if more than one linearly independent eigenvector has that eigenvalue. The set of all eigenvectors with a given eigenvalue, together with the zero vector, is its eigenspace. In a degenerate eigenspace, any nonzero linear combination of eigenvectors is also an eigenvector with the same eigenvalue.

### Connection with quantum mechanics

The time-independent Schrödinger equation studied in Module 2,

$$
\hat H\psi_n=E_n\psi_n,
$$

is an eigenvalue equation. Here $\hat H$ is the Hamiltonian operator, $E_n$ is an allowed energy, and $\psi_n$ is its corresponding energy eigenfunction. The same mathematical structure is used to study other observable physical quantities.

## 3.5 Hermitian transformations

### Hermitian operator

An operator is called Hermitian if it is equal to its adjoint:

$$
\boxed{\hat A^\dagger=\hat A.}\tag{20}
$$

Equivalently, for vectors in the appropriate domain,

$$
\langle\phi|\hat A\psi\rangle=\langle\hat A\phi|\psi\rangle.\tag{21}
$$

For a matrix, this means that $A_{ij}=A_{ji}^*$. The diagonal elements are real, and the elements on opposite sides of the diagonal are complex conjugates.

For example,

$$
A=\begin{pmatrix}2&i\\-i&3\end{pmatrix}
$$

is Hermitian. Its conjugate transpose is equal to the original matrix.

### Important properties

The following properties of Hermitian matrices have already been established in the study of vector spaces and matrices. They are equally important in quantum mechanics.

- The eigenvalues of a Hermitian operator are real.
- Eigenvectors corresponding to distinct eigenvalues are orthogonal.
- In finite-dimensional spaces, a Hermitian operator has a complete orthonormal basis of eigenvectors. In a degenerate eigenspace, orthonormal eigenvectors can be chosen.

For clarity, the first two results follow directly from equation (21). If $\hat A|a\rangle=a|a\rangle$, then

$$
a\langle a|a\rangle=\langle a|\hat A|a\rangle=a^*\langle a|a\rangle.
$$

Since the norm of an eigenvector is nonzero, $a=a^*$, so $a$ is real. Similarly, for two eigenvectors with distinct eigenvalues $a$ and $b$,

$$
b\langle a|b\rangle=\langle a|\hat A|b\rangle=a\langle a|b\rangle.
$$

Thus $(b-a)\langle a|b\rangle=0$. Since $b\ne a$, the inner product is zero.

The physical importance of these properties is that measured values of physical quantities must be real, and different possible values can be represented by orthogonal states. In quantum mechanics, observables are represented by self-adjoint operators; at the finite-dimensional introductory level these are Hermitian operators. For differential operators the domain and boundary conditions must also be specified.

### Worked example

Check whether the following matrix is Hermitian and determine its eigenvalues:

$$
A=\begin{pmatrix}0&-i\\i&0\end{pmatrix}.
$$

The complex conjugate of the matrix is

$$
A^*=\begin{pmatrix}0&i\\-i&0\end{pmatrix}.
$$

Transposing, $A^\dagger=A$. Hence the matrix is Hermitian. The characteristic equation is

$$
\begin{vmatrix}-a&-i\\i&-a\end{vmatrix}=a^2-1=0.
$$

Therefore the eigenvalues are $\boxed{a=+1,-1}$, both real.

## 3.6 Functions as vectors

A function can be regarded as a vector because functions can be added and multiplied by scalars. For example, if $f(x)$ and $g(x)$ are functions on an interval, then $af(x)+bg(x)$ is another function on the same interval.

This idea is essential in quantum mechanics, since a wavefunction represents a quantum state.

### Inner product of functions

For complex functions defined on an interval $[a,b]$, the usual quantum mechanical inner product is

$$
\boxed{\langle f|g\rangle=\int_a^b f^*(x)g(x)\,dx.}\tag{22}
$$

For functions defined over the whole real line, the limits are $-\infty$ and $+\infty$. The norm is

$$
\|f\|=\left(\int_a^b|f(x)|^2\,dx\right)^{1/2}.\tag{23}
$$

Two functions are orthogonal when their inner product is zero. A function is normalised when the integral of its modulus squared is one.

This is the same mathematical condition as the normalisation of the wavefunction introduced in Module 1.

### Orthonormal functions and expansion

A set of functions $u_1(x),u_2(x),\ldots$ is orthonormal if

$$
\int_a^b u_m^*(x)u_n(x)\,dx=\delta_{mn}.\tag{24}
$$

If the set forms a complete orthonormal basis, a square-integrable function in the corresponding space can be expanded as

$$
f(x)=\sum_n c_nu_n(x),\qquad c_n=\int_a^b u_n^*(x)f(x)\,dx.\tag{25}
$$

The equality is understood in the norm of the function space. In simple regular examples, the expansion also gives the familiar pointwise series away from discontinuities.

For example, the normalised stationary states of a particle in an infinite square well of width $L$ are

$$
u_n(x)=\sqrt{\frac2L}\sin\left(\frac{n\pi x}{L}\right),\qquad 0<x<L,\quad n=1,2,\ldots
$$

These functions form an orthonormal basis for square-integrable functions on the interval. Unlike $\mathbb C^2$, which has only two basis vectors, this space has infinitely many basis functions.

### Worked example

Check the orthogonality of the functions $f(x)=1$ and $g(x)=x$ on the interval $[-1,1]$, and normalise them.

$$
\langle f|g\rangle=\int_{-1}^1 x\,dx=0,
$$

because the integrand is odd on a symmetric interval. Their norms squared are

$$
\langle f|f\rangle=\int_{-1}^1 dx=2,
$$

$$
\langle g|g\rangle=\int_{-1}^1 x^2\,dx=\frac23.
$$

Therefore, the normalised functions are

$$
\boxed{u_1(x)=\frac1{\sqrt2},\qquad u_2(x)=\sqrt{\frac32}\,x.}
$$

They are orthonormal. They span a two-dimensional subspace of the much larger space of functions on this interval.

### Linear transformations of functions

Operators can act directly on functions. For instance, multiplication by $x$ and differentiation with respect to $x$ are linear operations:

$$
\frac d{dx}[af(x)+bg(x)]=a\frac{df}{dx}+b\frac{dg}{dx}.
$$

The momentum and Hamiltonian operators involve such operations. Their domains and physical interpretations will be considered in the next module.

## Questions

### Short Answer Questions (3 Marks)

1. What is a vector space? Give an example of a complex vector space.
2. Explain why a quantum mechanical vector need not be a vector in ordinary physical space.
3. Explain the meaning of a ket and its corresponding bra.
4. Define linear independence and basis of a vector space.
5. What is meant by the dimension of a vector space?
6. Define the inner product of two complex vectors and state its main properties.
7. Explain why complex conjugation is required in the inner product.
8. Define norm and explain how a nonzero vector is normalised.
9. Define orthogonality and orthonormality.
10. Write the orthonormality condition using the Kronecker delta.
11. Write the expression for the expansion coefficient in an orthonormal basis.
12. State the Cauchy–Schwarz inequality and its equality condition.
13. Define a linear transformation with an example.
14. Write the expression for matrix elements of a linear operator in an orthonormal basis.
15. Define identity operator and operator product.
16. Define commutator. When do two operators commute?
17. Define the adjoint of an operator.
18. State the rules for the adjoint of an operator product and scalar multiple.
19. Define eigenvalue and eigenvector.
20. What is meant by a degenerate eigenvalue?
21. Write the characteristic equation used to find matrix eigenvalues.
22. Explain why the time-independent Schrödinger equation is an eigenvalue equation.
23. Define a Hermitian operator. State its important properties.
24. Explain the importance of Hermitian operators in quantum mechanics.
25. Explain how functions can be treated as vectors.
26. Write the inner product of two functions on an interval.
27. Define the norm and orthogonality of functions.
28. Write the expansion of a function in a complete orthonormal set of functions.
29. Explain why the functions of a particle in an infinite well form an infinite-dimensional basis.
30. Normalise the vector $(2,-i)^T$.
31. Calculate the inner product of $(1,i)^T$ and $(2,-i)^T$.
32. Check whether $(1,1)^T/\sqrt2$ and $(1,-1)^T/\sqrt2$ are orthonormal.
33. Determine the adjoint of $\begin{pmatrix}1&i\\2&3\end{pmatrix}$.
34. Check whether $\begin{pmatrix}2&i\\-i&1\end{pmatrix}$ is Hermitian.
35. Find the eigenvalues of $\begin{pmatrix}4&0\\0&-2\end{pmatrix}$.
36. Check whether $1$ and $x$ are orthogonal on $[-2,2]$.
37. Normalise the function $f(x)=x$ on $[0,1]$.
38. Show that differentiation is a linear transformation of functions.

### Short Essay Questions (8 Marks)

1. Explain vector spaces, basis, dimension and Dirac notation with a two-dimensional example.
2. Explain the complex inner product, its properties, norm and normalisation. Normalise $(1,i,2)^T$.
3. Explain orthonormal bases. Obtain the expression for the expansion coefficients and show that the sum of their squared moduli is one for a normalised vector.
4. Define a linear transformation. Explain how a linear operator is represented by a matrix in an orthonormal basis and derive the rule for the transformed components.
5. Explain operator products, commutators and adjoints. For $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, calculate $AB$, $BA$ and $[A,B]$.
6. Explain eigenvalues, eigenvectors and degeneracy. Determine the eigenvalues and normalised eigenvectors of $A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$.
7. Define a Hermitian transformation. Explain the reality of its eigenvalues and the orthogonality of eigenvectors belonging to distinct eigenvalues. Discuss their physical importance.
8. Explain how functions can be regarded as vectors. Define the inner product, normalisation, orthogonality and expansion in a complete orthonormal basis.
9. The vectors $|u\rangle=(1,i)^T/\sqrt2$ and $|v\rangle=(1,-i)^T/\sqrt2$ are given. Show that they form an orthonormal basis and find the expansion coefficients of the normalised vector $(1,1)^T/\sqrt2$ in this basis.
10. Find the eigenvalues and normalised eigenvectors of $A=\begin{pmatrix}0&i\\-i&0\end{pmatrix}$. Verify that the matrix is Hermitian and its eigenvectors are orthogonal.
11. Find the normalised functions proportional to $1$ and $x$ on $[-2,2]$. Show that they are orthogonal and express the function $f(x)=1+x$ as a linear combination of these normalised functions.
12. For the functions $u_1=\sqrt{2/L}\sin(\pi x/L)$ and $u_2=\sqrt{2/L}\sin(2\pi x/L)$ on $[0,L]$, verify their normalisation and mutual orthogonality. Find the norm of $f=(u_1+iu_2)/\sqrt2$.
