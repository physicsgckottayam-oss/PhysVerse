---
course: Essential Mathematics for Physics
module: 2
title: Matrices
---

# Module 2: Matrices

Matrices provide a convenient mathematical method for arranging numbers, representing linear transformations and solving systems of simultaneous equations. They are widely used in mechanics, electromagnetism, quantum mechanics and other branches of physics.

In the preceding module, a linear operator was introduced as an operation that preserves linear combinations of vectors. When a basis is chosen in a finite-dimensional vector space, a linear operator can be represented by a matrix.

An important application of matrices is the determination of eigenvalues and eigenvectors. These concepts are particularly useful in quantum mechanics, where the possible measured values of physical quantities are related to the eigenvalues of the corresponding operators.

## Basic matrix algebra

A rectangular arrangement of numbers or mathematical quantities in rows and columns is called a **matrix**. A matrix with $m$ rows and $n$ columns is written as

$$
A=\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix}
$$

The elements are denoted by $a_{ij}$; $i$ specifies the row and $j$ the column. Its order is $m\times n$. For example, the matrix

$$
A=\begin{pmatrix}2&3&1\\4&0&5\end{pmatrix}
$$

has order $2\times3$, with $a_{12}=3$ and $a_{23}=5$.

A row matrix has a single row and a column matrix has a single column. A square matrix has equal numbers of rows and columns. Its elements $a_{11},a_{22},\ldots,a_{nn}$ constitute the principal diagonal. A zero matrix contains only zeros. An identity matrix has unit diagonal elements and all other elements zero:

$$
I_3=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}
$$

Two matrices are equal if their orders are equal and their corresponding elements are equal.

## Addition and subtraction of matrices

Matrices of the same order may be added or subtracted element by element:

$$
A+B=(a_{ij}+b_{ij}),\qquad A-B=(a_{ij}-b_{ij})
$$

For example,

$$
\begin{pmatrix}1&2\\3&4\end{pmatrix}+\begin{pmatrix}2&-1\\0&3\end{pmatrix}=\begin{pmatrix}3&1\\3&7\end{pmatrix}
$$

Addition obeys the commutative and associative laws. Multiplying a matrix by a scalar $k$ multiplies every element by $k$: $kA=(ka_{ij})$. For example,

$$
3\begin{pmatrix}1&2\\-1&4\end{pmatrix}=\begin{pmatrix}3&6\\-3&12\end{pmatrix}
$$

## Multiplication of matrices

Two matrices $A$ and $B$ may be multiplied in the order $AB$ if the number of columns of $A$ equals the number of rows of $B$. The product of matrices of orders $m\times n$ and $n\times p$ has order $m\times p$. The element $c_{ij}$ of the product is the sum of the products of corresponding entries of row $i$ of $A$ and column $j$ of $B$:

$$
\boxed{c_{ij}=\sum_{k=1}^n a_{ik}b_{kj}}\tag{1}
$$

For example,

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}p&q\\r&s\end{pmatrix}=\begin{pmatrix}ap+br&aq+bs\\cp+dr&cq+ds\end{pmatrix}
$$

Matrix multiplication is associative and distributive:

$$
A(BC)=(AB)C,\quad A(B+C)=AB+AC,\quad(A+B)C=AC+BC
$$

It is not generally commutative, even when both products exist. For square matrices $AI=IA=A$. The product of two nonzero matrices can be the zero matrix.

### Worked example

For $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}2&0\\3&1\end{pmatrix}$,

$$
AB=\begin{pmatrix}1(2)+2(3)&1(0)+2(1)\\0(2)+1(3)&0(0)+1(1)\end{pmatrix}=\boxed{\begin{pmatrix}8&2\\3&1\end{pmatrix}}
$$

$$
BA=\boxed{\begin{pmatrix}2&4\\3&7\end{pmatrix}}
$$

Thus $AB\ne BA$.

## Direct sum of matrices

The direct sum of square matrices of orders $m$ and $n$ is

$$
\boxed{A\oplus B=\begin{pmatrix}A&0\\0&B\end{pmatrix}}\tag{2}
$$

The zeros are zero matrices of appropriate orders. The result is a square block diagonal matrix of order $m+n$. It is useful for representing two independent linear transformations by a single matrix.

**Worked example.** For $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B=\begin{pmatrix}5&6\\7&8\end{pmatrix}$,

$$
\boxed{A\oplus B=\begin{pmatrix}1&2&0&0\\3&4&0&0\\0&0&5&6\\0&0&7&8\end{pmatrix}}
$$

## Direct product of matrices

The direct product (Kronecker product or tensor product) $A\otimes B$ is obtained by replacing each element $a_{ij}$ of $A$ by the block $a_{ij}B$.

$$
\boxed{\begin{pmatrix}a&b\\c&d\end{pmatrix}\otimes B=\begin{pmatrix}aB&bB\\cB&dB\end{pmatrix}}\tag{3}
$$

For orders $m\times n$ and $p\times q$, the direct product has order $mp\times nq$. It is important in quantum mechanics for constructing operators on combined systems.

**Worked example.** For $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$,

$$
A\otimes B=\begin{pmatrix}B&2B\\0B&3B\end{pmatrix}=\boxed{\begin{pmatrix}1&0&2&0\\2&1&4&2\\0&0&3&0\\0&0&6&3\end{pmatrix}}
$$

| Direct sum | Direct product |
|---|---|
| $A\oplus B$ | $A\otimes B$ |
| Separate diagonal blocks | Each element of $A$ multiplies $B$ |
| Order $m+n$ for square matrices | Order $mn$ for square matrices |
| Independent transformations | Combined vector spaces |

## Transpose and conjugates of a matrix

### Transpose

The transpose is obtained by interchanging rows and columns:

$$
\boxed{(A^T)_{ij}=a_{ji}}\tag{4}
$$

If $A$ has order $m\times n$, $A^T$ has order $n\times m$. For example,

$$
\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}^T=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}
$$

The properties are $(A^T)^T=A$, $(A+B)^T=A^T+B^T$, $(kA)^T=kA^T$ and

$$
\boxed{(AB)^T=B^TA^T}\tag{5}
$$

### Complex conjugate

The complex conjugate $A^*$ is obtained by replacing each entry with its complex conjugate. For example,

$$
\begin{pmatrix}1+i&2-i\\3i&4\end{pmatrix}^*=\begin{pmatrix}1-i&2+i\\-3i&4\end{pmatrix}
$$

Its properties are $(A^*)^*=A$, $(A+B)^*=A^*+B^*$, $(kA)^*=k^*A^*$ and $(AB)^*=A^*B^*$. Complex conjugation does not reverse the order of multiplication.

### Conjugate transpose

The conjugate transpose, or Hermitian adjoint, is obtained by taking both the complex conjugate and the transpose:

$$
\boxed{A^\dagger=(A^*)^T=(A^T)^*}\tag{6}
$$

Thus $(A^\dagger)_{ij}=a_{ji}^*$. For example,

$$
\begin{pmatrix}1+i&2\\3i&4-i\end{pmatrix}^\dagger=\begin{pmatrix}1-i&-3i\\2&4+i\end{pmatrix}
$$

Its properties are $(A^\dagger)^\dagger=A$, $(A+B)^\dagger=A^\dagger+B^\dagger$, $(kA)^\dagger=k^*A^\dagger$ and

$$
\boxed{(AB)^\dagger=B^\dagger A^\dagger}\tag{7}
$$

For real matrices, $A^\dagger=A^T$.

### Inner product in matrix notation

For complex column vectors $\mathbf u,\mathbf v$, $\mathbf u^\dagger$ is the row vector of conjugated components. Hence

$$
\boxed{\langle\mathbf u,\mathbf v\rangle=\mathbf u^\dagger\mathbf v}\tag{8}
$$

$$
\boxed{\|\mathbf u\|^2=\mathbf u^\dagger\mathbf u}\tag{9}
$$

## Trace of a matrix

The sum of the principal diagonal elements of a square matrix is called its trace:

$$
\boxed{\operatorname{Tr}(A)=\sum_{i=1}^n a_{ii}}\tag{10}
$$

For $A=\begin{pmatrix}2&1&3\\4&-1&0\\1&5&6\end{pmatrix}$, its trace is $2-1+6=7$.

The trace is linear: $\operatorname{Tr}(A+B)=\operatorname{Tr}(A)+\operatorname{Tr}(B)$ and $\operatorname{Tr}(kA)=k\operatorname{Tr}(A)$. Further, $\operatorname{Tr}(A^T)=\operatorname{Tr}(A)$ and $\operatorname{Tr}(A^\dagger)=[\operatorname{Tr}(A)]^*$.

An important property is

$$
\boxed{\operatorname{Tr}(AB)=\operatorname{Tr}(BA)}\tag{11}
$$

To prove it, use $(AB)_{ii}=\sum_j a_{ij}b_{ji}$. Taking the trace,

$$
\operatorname{Tr}(AB)=\sum_i\sum_j a_{ij}b_{ji}=\sum_j\sum_i b_{ji}a_{ij}=\operatorname{Tr}(BA)
$$

This holds even if $AB\ne BA$. For three matrices cyclic interchange is allowed, but arbitrary interchange is not: $\operatorname{Tr}(ABC)=\operatorname{Tr}(BCA)=\operatorname{Tr}(CAB)$.

## Determinant of a matrix

The determinant is a scalar quantity associated with a square matrix, denoted by $\det A$ or $|A|$. It provides information including whether an inverse exists.

For a matrix of order 2,

$$
\boxed{\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc}\tag{12}
$$

The minor $M_{ij}$ of $a_{ij}$ is the determinant obtained by deleting row $i$ and column $j$. Its cofactor is

$$
\boxed{C_{ij}=(-1)^{i+j}M_{ij}}\tag{13}
$$

For a matrix of order 3 the signs of the cofactors are $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$. Expanding along the first row gives

$$
\begin{aligned}\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}&=a\begin{vmatrix}e&f\\h&i\end{vmatrix}-b\begin{vmatrix}d&f\\g&i\end{vmatrix}+c\begin{vmatrix}d&e\\g&h\end{vmatrix}\\&=a(ei-fh)-b(di-fg)+c(dh-eg)\end{aligned}\tag{14}
$$

Expansion along any row or column gives the same determinant.

### Properties of determinants

- $\det(A^T)=\det A$.
- Interchanging any two rows or columns reverses the sign.
- Identical or proportional rows or columns give zero determinant.
- Multiplying one row by a scalar multiplies the determinant by that scalar.
- Adding a multiple of one row to another does not change the determinant.

$$
\boxed{\det(AB)=\det A\det B}\tag{15}
$$

For order $n$, $\det(kA)=k^n\det A$ and $\det I=1$. The determinant of a diagonal or triangular matrix is the product of its diagonal elements.

A square matrix is singular if $\det A=0$ and nonsingular if $\det A\ne0$. Only nonsingular matrices possess ordinary inverses.

### Worked example

$$
\begin{aligned}\begin{vmatrix}1&2&3\\0&1&4\\5&6&0\end{vmatrix}&=1(0-24)-2(0-20)+3(0-5)\\&=-24+40-15=\boxed1\end{aligned}
$$

The matrix is nonsingular.

## Inverse of a matrix

The inverse of a square matrix satisfies

$$
\boxed{AA^{-1}=A^{-1}A=I}\tag{16}
$$

It exists only if $\det A\ne0$.

The adjugate (classical adjoint) is the transpose of the cofactor matrix, $\operatorname{adj}A=C^T$. It satisfies the standard identity

$$
A(\operatorname{adj}A)=(\operatorname{adj}A)A=(\det A)I\tag{17}
$$

Dividing by the nonzero determinant and comparing with the definition of inverse,

$$
\boxed{A^{-1}=\frac{\operatorname{adj}A}{\det A}}\tag{18}
$$

The classical adjoint is different from the Hermitian adjoint $A^\dagger$.

For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, the cofactor matrix is $\begin{pmatrix}d&-c\\-b&a\end{pmatrix}$; transposing it and dividing by $ad-bc$ gives

$$
\boxed{A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}}\tag{19}
$$

Properties include $(A^{-1})^{-1}=A$, $(A^T)^{-1}=(A^{-1})^T$, $(A^\dagger)^{-1}=(A^{-1})^\dagger$, $\det(A^{-1})=1/\det A$ and

$$
\boxed{(AB)^{-1}=B^{-1}A^{-1}}\tag{20}
$$

**Worked example.** For $A=\begin{pmatrix}3&2\\1&1\end{pmatrix}$, $\det A=3-2=1$.

$$
\boxed{A^{-1}=\begin{pmatrix}1&-2\\-1&3\end{pmatrix}}
$$

Verification:

$$
AA^{-1}=\begin{pmatrix}3-2&-6+6\\1-1&-2+3\end{pmatrix}=I
$$

## Elementary row operations

The three elementary row operations are interchange of two rows, multiplication of a row by a nonzero scalar, and addition of a multiple of one row to another. They are represented by notations such as $R_1\leftrightarrow R_2$, $R_2\to kR_2$ and $R_2\to R_2-3R_1$.

### Inverse by elementary row operations

The Gauss–Jordan method starts with the augmented matrix $[A\mid I]$. Perform the same elementary row operations on both blocks until the left block becomes the identity matrix. The right block then contains the inverse:

$$
\boxed{[A\mid I]\longrightarrow[I\mid A^{-1}]}\tag{21}
$$

**Worked example.** Find the inverse of $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$.

$$
\left(\begin{array}{cc|cc}1&2&1&0\\3&5&0&1\end{array}\right)
$$

Apply $R_2\to R_2-3R_1$:

$$
\left(\begin{array}{cc|cc}1&2&1&0\\0&-1&-3&1\end{array}\right)
$$

Apply $R_2\to-R_2$:

$$
\left(\begin{array}{cc|cc}1&2&1&0\\0&1&3&-1\end{array}\right)
$$

Finally apply $R_1\to R_1-2R_2$:

$$
\left(\begin{array}{cc|cc}1&0&-5&2\\0&1&3&-1\end{array}\right)
$$

Hence

$$
\boxed{A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}}
$$

## Rank of a matrix

The maximum number of linearly independent rows is the row rank, and the maximum number of linearly independent columns is the column rank. They are equal; their common value is called the rank. For example, $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ has rank 1, since its second row is twice its first. For an $m\times n$ matrix,

$$
\boxed{\operatorname{rank}(A)\le\min(m,n)}\tag{22}
$$

A zero matrix has rank zero. A nonsingular matrix of order $n$ has rank $n$. Rank is also equal to the highest order of any nonzero minor contained in the matrix.

### Row echelon form

In row echelon form, all zero rows occur below nonzero rows, the first nonzero element of each successive row lies to the right of the corresponding element in the preceding row, and elements below each leading entry are zero. The number of nonzero rows in this form is the rank, since elementary row operations do not change rank.

**Worked example.** Find the rank of

$$
A=\begin{pmatrix}1&2&3\\2&4&6\\1&1&2\end{pmatrix}
$$

Apply $R_2\to R_2-2R_1$ and $R_3\to R_3-R_1$:

$$
\begin{pmatrix}1&2&3\\0&0&0\\0&-1&-1\end{pmatrix}
$$

Interchanging rows 2 and 3 gives

$$
\begin{pmatrix}1&2&3\\0&-1&-1\\0&0&0\end{pmatrix}
$$

There are two nonzero rows, so $\boxed{\operatorname{rank}(A)=2}$.

## Simultaneous linear equations

A system of $m$ linear equations in $n$ unknowns can be written in matrix form as

$$
\boxed{AX=B}\tag{23}
$$

Here $A=(a_{ij})$ is the coefficient matrix, $X=(x_1,\ldots,x_n)^T$ is the column of unknown quantities and $B=(b_1,\ldots,b_m)^T$ is the column of constants.

### Solution using the inverse matrix

If the number of equations equals the number of unknowns and $A$ is nonsingular, multiply $AX=B$ from the left by $A^{-1}$:

$$
A^{-1}AX=A^{-1}B,\qquad IX=A^{-1}B
$$

$$
\boxed{X=A^{-1}B}\tag{24}
$$

**Worked example.** Solve $2x+y=5$ and $x+3y=5$.

$$
\begin{pmatrix}2&1\\1&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}5\\5\end{pmatrix}
$$

The determinant is $6-1=5$. Thus

$$
\begin{pmatrix}x\\y\end{pmatrix}=\frac15\begin{pmatrix}3&-1\\-1&2\end{pmatrix}\begin{pmatrix}5\\5\end{pmatrix}=\frac15\begin{pmatrix}10\\5\end{pmatrix}
$$

Therefore $\boxed{x=2,\ y=1}$.

## Solution by Gaussian elimination

Form the augmented matrix $[A\mid B]$, reduce it to row echelon form using elementary row operations and obtain the unknowns by back substitution.

**Worked example.** Solve

$$
\begin{aligned}x+y+z&=6\\2x+y-z&=1\\x-y+2z&=5\end{aligned}
$$

The augmented matrix is

$$
\left(\begin{array}{ccc|c}1&1&1&6\\2&1&-1&1\\1&-1&2&5\end{array}\right)
$$

Apply $R_2\to R_2-2R_1$ and $R_3\to R_3-R_1$:

$$
\left(\begin{array}{ccc|c}1&1&1&6\\0&-1&-3&-11\\0&-2&1&-1\end{array}\right)
$$

Apply $R_3\to R_3-2R_2$:

$$
\left(\begin{array}{ccc|c}1&1&1&6\\0&-1&-3&-11\\0&0&7&21\end{array}\right)
$$

From the third equation $7z=21$, so $z=3$. The second gives $-y-9=-11$, hence $y=2$. The first gives $x+2+3=6$. Therefore $\boxed{x=1,\ y=2,\ z=3}$.

## Consistency of simultaneous linear equations

A system is consistent if it has at least one solution; otherwise it is inconsistent. The Rouché–Capelli theorem states that $AX=B$ is consistent if and only if

$$
\boxed{\operatorname{rank}(A)=\operatorname{rank}([A\mid B])}\tag{25}
$$

Let $n$ be the number of unknowns.

| Rank condition | Nature of solution |
|---|---|
| Equal ranks $=n$ | Unique solution |
| Equal ranks $<n$ | Infinitely many solutions |
| Unequal ranks | No solution |

**Example of an inconsistent system.** For $x+y=2$, $2x+2y=5$, row reduction gives

$$
\left(\begin{array}{cc|c}1&1&2\\2&2&5\end{array}\right)\longrightarrow\left(\begin{array}{cc|c}1&1&2\\0&0&1\end{array}\right)
$$

The second row means $0=1$. The ranks are 1 and 2; the system has no solution.

**Example of infinitely many solutions.** For $x+y=3$, $2x+2y=6$,

$$
\left(\begin{array}{cc|c}1&1&3\\2&2&6\end{array}\right)\longrightarrow\left(\begin{array}{cc|c}1&1&3\\0&0&0\end{array}\right)
$$

The common rank is 1, less than 2. Taking $y=t$ gives $\boxed{x=3-t,\ y=t}$ for arbitrary real $t$.

## Homogeneous linear equations

A homogeneous system has all constant terms zero:

$$
\boxed{AX=0}\tag{26}
$$

It always possesses the trivial solution $X=0$. For $n$ unknowns it has nontrivial solutions if

$$
\boxed{\operatorname{rank}(A)<n}\tag{27}
$$

For a square coefficient matrix this is equivalent to

$$
\boxed{\det A=0}\tag{28}
$$

This condition is important in the determination of eigenvectors.

## Special types of square matrices

### Diagonal matrices

A square matrix is diagonal if $a_{ij}=0$ for $i\ne j$. A general diagonal matrix is $D=\operatorname{diag}(d_1,\ldots,d_n)$. Its determinant is $d_1\cdots d_n$, trace is $d_1+\cdots+d_n$, inverse is $\operatorname{diag}(1/d_1,\ldots,1/d_n)$ if all entries are nonzero, and $D^k=\operatorname{diag}(d_1^k,\ldots,d_n^k)$. The identity matrix is a special diagonal matrix.

### Triangular matrices

An upper triangular matrix has all elements below the principal diagonal zero; a lower triangular matrix has all elements above it zero. For example,

$$
U=\begin{pmatrix}2&1&3\\0&4&5\\0&0&6\end{pmatrix},\qquad L=\begin{pmatrix}2&0&0\\1&4&0\\3&5&6\end{pmatrix}
$$

Their determinants are both $2(4)(6)=48$. Products of upper triangular matrices remain upper triangular, and similarly for lower triangular matrices.

## Symmetric and antisymmetric matrices

A symmetric matrix satisfies

$$
\boxed{A^T=A}\tag{29}
$$

so $a_{ij}=a_{ji}$. Real symmetric matrices occur in moments of inertia and coupled oscillations. An antisymmetric or skew-symmetric matrix satisfies

$$
\boxed{A^T=-A}\tag{30}
$$

so $a_{ij}=-a_{ji}$. For a diagonal element, $a_{ii}=-a_{ii}$ implies $2a_{ii}=0$, hence $a_{ii}=0$. Therefore its trace is zero. Examples are

$$
S=\begin{pmatrix}1&2&3\\2&4&5\\3&5&6\end{pmatrix},\quad K=\begin{pmatrix}0&2&-3\\-2&0&4\\3&-4&0\end{pmatrix}
$$

### Decomposition into symmetric and antisymmetric matrices

Let $S=(A+A^T)/2$ and $K=(A-A^T)/2$. Taking transposes gives $S^T=S$ and $K^T=-K$. Adding gives $S+K=A$. Thus

$$
\boxed{A=\frac12(A+A^T)+\frac12(A-A^T)}\tag{31}
$$

**Worked example.** Decompose $A=\begin{pmatrix}2&5\\1&4\end{pmatrix}$. Since $A^T=\begin{pmatrix}2&1\\5&4\end{pmatrix}$,

$$
S=\frac12\begin{pmatrix}4&6\\6&8\end{pmatrix}=\begin{pmatrix}2&3\\3&4\end{pmatrix}
$$

$$
K=\frac12\begin{pmatrix}0&4\\-4&0\end{pmatrix}=\begin{pmatrix}0&2\\-2&0\end{pmatrix}
$$

## Orthogonal matrices

A real square matrix $Q$ is orthogonal if its transpose equals its inverse:

$$
\boxed{Q^T=Q^{-1}}\tag{32}
$$

$$
\boxed{Q^TQ=QQ^T=I}\tag{33}
$$

Its rows and columns form orthonormal sets. Taking determinants gives $\det(Q^T)\det Q=1$. Because $\det(Q^T)=\det Q$, $(\det Q)^2=1$.

$$
\boxed{\det Q=\pm1}\tag{34}
$$

### Preservation of length and inner product

Let $\mathbf x'=Q\mathbf x$. Then

$$
\|\mathbf x'\|^2=(Q\mathbf x)^TQ\mathbf x=\mathbf x^TQ^TQ\mathbf x=\mathbf x^T\mathbf x
$$

$$
\boxed{\|\mathbf x'\|=\|\mathbf x\|}\tag{35}
$$

Similarly for $\mathbf y'=Q\mathbf y$,

$$
\boxed{(\mathbf x')^T\mathbf y'=\mathbf x^TQ^TQ\mathbf y=\mathbf x^T\mathbf y}\tag{36}
$$

Hence orthogonal transformations preserve lengths and angles.

A two-dimensional anticlockwise rotation is represented by

$$
Q=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}
$$

Multiplication of $Q^T$ by $Q$ gives $I$ because $\cos^2\theta+\sin^2\theta=1$ and the off-diagonal terms cancel. Therefore the rotation matrix is orthogonal.

**Worked example.** For $Q=\frac15\begin{pmatrix}3&-4\\4&3\end{pmatrix}$,

$$
Q^TQ=\frac1{25}\begin{pmatrix}3&4\\-4&3\end{pmatrix}\begin{pmatrix}3&-4\\4&3\end{pmatrix}=\frac1{25}\begin{pmatrix}25&0\\0&25\end{pmatrix}=I
$$

Thus $Q$ is orthogonal and $Q^{-1}=Q^T=\frac15\begin{pmatrix}3&4\\-4&3\end{pmatrix}$.

## Hermitian matrices

A square matrix is Hermitian if

$$
\boxed{A^\dagger=A}\tag{37}
$$

so $a_{ij}=a_{ji}^*$. In particular, $a_{ii}=a_{ii}^*$, so diagonal elements are real. For example,

$$
A=\begin{pmatrix}2&1+i\\1-i&3\end{pmatrix}
$$

is Hermitian. A real symmetric matrix is a special case. Hermitian matrices represent observable physical quantities in finite-dimensional quantum systems.

## Anti-Hermitian matrices

An anti-Hermitian or skew-Hermitian matrix satisfies

$$
\boxed{A^\dagger=-A}\tag{38}
$$

so $a_{ij}=-a_{ji}^*$. A diagonal entry $a_{ii}=x+iy$ satisfies $x+iy=-x+iy$, hence $x=0$. Its diagonal entries are purely imaginary or zero. For example,

$$
A=\begin{pmatrix}2i&1+i\\-1+i&-3i\end{pmatrix}
$$

is anti-Hermitian. A real antisymmetric matrix is a special case.

If $A$ is Hermitian, $(iA)^\dagger=-iA$, so $iA$ is anti-Hermitian. Similarly, multiplying an anti-Hermitian matrix by $i$ produces a Hermitian matrix.

### Decomposition into Hermitian and anti-Hermitian matrices

Let $H=(A+A^\dagger)/2$ and $K=(A-A^\dagger)/2$. Then $H^\dagger=H$, $K^\dagger=-K$ and $H+K=A$. Therefore

$$
\boxed{A=\frac12(A+A^\dagger)+\frac12(A-A^\dagger)}\tag{39}
$$

**Worked example.** For $A=\begin{pmatrix}2+i&3\\1&4-i\end{pmatrix}$, its adjoint is $\begin{pmatrix}2-i&1\\3&4+i\end{pmatrix}$. Hence

$$
H=\frac12\begin{pmatrix}4&4\\4&8\end{pmatrix}=\boxed{\begin{pmatrix}2&2\\2&4\end{pmatrix}}
$$

$$
K=\frac12\begin{pmatrix}2i&2\\-2&-2i\end{pmatrix}=\boxed{\begin{pmatrix}i&1\\-1&-i\end{pmatrix}}
$$

## Unitary matrices

A square complex matrix $U$ is unitary if

$$
\boxed{U^\dagger=U^{-1}}\tag{40}
$$

$$
\boxed{U^\dagger U=UU^\dagger=I}\tag{41}
$$

Its columns and rows form orthonormal sets. Real unitary matrices are orthogonal. Taking determinants of $U^\dagger U=I$ gives $(\det U)^*\det U=1$. Hence

$$
\boxed{|\det U|=1}\tag{42}
$$

The determinant may be any complex number of unit magnitude.

### Preservation of norm and inner product

Let $\mathbf x'=U\mathbf x$. Then

$$
\|\mathbf x'\|^2=(U\mathbf x)^\dagger U\mathbf x=\mathbf x^\dagger U^\dagger U\mathbf x=\mathbf x^\dagger\mathbf x
$$

$$
\boxed{\|\mathbf x'\|=\|\mathbf x\|}\tag{43}
$$

Similarly, for $\mathbf y'=U\mathbf y$,

$$
\boxed{\langle\mathbf x',\mathbf y'\rangle=\mathbf x^\dagger U^\dagger U\mathbf y=\langle\mathbf x,\mathbf y\rangle}\tag{44}
$$

Unitary transformations are important because they preserve the norms and inner products of quantum states.

**Worked example.** Let $U=\frac1{\sqrt2}\begin{pmatrix}1&i\\i&1\end{pmatrix}$. Then

$$
U^\dagger U=\frac12\begin{pmatrix}1&-i\\-i&1\end{pmatrix}\begin{pmatrix}1&i\\i&1\end{pmatrix}=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=I
$$

Thus $U$ is unitary.

## Normal matrices

A square matrix is normal if it commutes with its conjugate transpose:

$$
\boxed{AA^\dagger=A^\dagger A}\tag{45}
$$

Every Hermitian matrix is normal because both products equal $A^2$. Every anti-Hermitian matrix is normal because both equal $-A^2$. Every unitary matrix is normal because both products equal $I$. However, not all normal matrices belong to these three classes. The diagonal matrix $\operatorname{diag}(2+i,3-i)$ is normal but is neither Hermitian, anti-Hermitian nor unitary.

| Matrix type | Defining condition |
|---|---|
| Diagonal | $a_{ij}=0$ for $i\ne j$ |
| Upper triangular | $a_{ij}=0$ for $i>j$ |
| Lower triangular | $a_{ij}=0$ for $i<j$ |
| Symmetric | $A^T=A$ |
| Antisymmetric | $A^T=-A$ |
| Orthogonal | $Q^TQ=I$ (real) |
| Hermitian | $A^\dagger=A$ |
| Anti-Hermitian | $A^\dagger=-A$ |
| Unitary | $U^\dagger U=I$ |
| Normal | $AA^\dagger=A^\dagger A$ |

## Eigenvalues and eigenvectors

When a square matrix acts on a vector $\mathbf v$, a new vector $A\mathbf v$ is obtained. For certain nonzero vectors the action of the matrix produces only multiplication by a scalar. Such a vector is called an eigenvector, and the corresponding scalar is its eigenvalue:

$$
\boxed{A\mathbf v=\lambda\mathbf v,\quad \mathbf v\ne\mathbf0}\tag{46}
$$

For real eigenvectors and eigenvalues, a positive eigenvalue preserves direction, a negative eigenvalue reverses direction and a zero eigenvalue maps the eigenvector to the zero vector. The zero vector is not an eigenvector because it would satisfy the equation for every $\lambda$.

For $A=\operatorname{diag}(2,3)$, $(1,0)^T$ and $(0,1)^T$ are eigenvectors with eigenvalues 2 and 3. But $(1,1)^T$ is not an eigenvector, since its image $(2,3)^T$ is not a scalar multiple of it.

## Determination of eigenvalues and eigenvectors

Rearranging the eigenvalue equation using $I\mathbf v=\mathbf v$,

$$
A\mathbf v-\lambda I\mathbf v=0
$$

$$
\boxed{(A-\lambda I)\mathbf v=0}\tag{47}
$$

This homogeneous system must have a nontrivial solution. Consequently its determinant must be zero:

$$
\boxed{\det(A-\lambda I)=0}\tag{48}
$$

This is the characteristic equation or secular equation. Its roots are the eigenvalues. For order $n$, it has degree $n$, with $n$ roots over the complex numbers when multiplicities are counted.

For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$,

$$
(a-\lambda)(d-\lambda)-bc=0
$$

Expanding and using the trace and determinant,

$$
\boxed{\lambda^2-\operatorname{Tr}(A)\lambda+\det A=0}\tag{49}
$$

For each eigenvalue substitute it into $(A-\lambda I)\mathbf v=0$ to determine the ratios of the components. Any nonzero scalar multiple is an eigenvector with the same eigenvalue. When necessary, normalise the eigenvector by dividing by its norm.

### Worked example 1: Eigenvalues and eigenvectors of a symmetric matrix

Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

$$
\begin{vmatrix}2-\lambda&1\\1&2-\lambda\end{vmatrix}=0
$$

$$
(2-\lambda)^2-1=0\quad\Rightarrow\quad\lambda^2-4\lambda+3=0
$$

$$
(\lambda-1)(\lambda-3)=0
$$

Thus $\lambda_1=1$ and $\lambda_2=3$.

For $\lambda_1=1$,

$$
\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}
$$

so $x+y=0$. Taking $x=1$, $\mathbf v_1=(1,-1)^T$.

For $\lambda_2=3$,

$$
\begin{pmatrix}-1&1\\1&-1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}
$$

so $y=x$ and $\mathbf v_2=(1,1)^T$. The normalised eigenvectors are

$$
\boxed{\mathbf e_1=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix},\quad\mathbf e_2=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}}
$$

Their inner product is $(1-1)/2=0$.

### Worked example 2: Eigenvalues and eigenvectors of a general matrix

For $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, the characteristic equation is

$$
(4-\lambda)(3-\lambda)-2=0
$$

$$
\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)=0
$$

For $\lambda_1=5$, $(A-5I)\mathbf v=0$ gives $-x+y=0$. For $\lambda_2=2$, $(A-2I)\mathbf v=0$ gives $2x+y=0$. Choosing $x=1$ in each case,

$$
\boxed{\lambda_1=5,\ \mathbf v_1=\begin{pmatrix}1\\1\end{pmatrix};\qquad\lambda_2=2,\ \mathbf v_2=\begin{pmatrix}1\\-2\end{pmatrix}}
$$

The eigenvectors are independent but not orthogonal because their scalar product is $1-2=-1$.

## General properties of eigenvalues and eigenvectors

The sum and product of eigenvalues, counted with multiplicity, are

$$
\boxed{\operatorname{Tr}(A)=\sum_{i=1}^n\lambda_i}\tag{50}
$$

$$
\boxed{\det A=\prod_{i=1}^n\lambda_i}\tag{51}
$$

For order 2, compare the coefficients of $(\lambda-\lambda_1)(\lambda-\lambda_2)=\lambda^2-(\lambda_1+\lambda_2)\lambda+\lambda_1\lambda_2$ with equation (49).

If $A\mathbf v=\lambda\mathbf v$, then $A^2\mathbf v=A(\lambda\mathbf v)=\lambda A\mathbf v=\lambda^2\mathbf v$. Generally,

$$
\boxed{A^k\mathbf v=\lambda^k\mathbf v}\tag{52}
$$

For a nonsingular matrix, multiply $A\mathbf v=\lambda\mathbf v$ by $A^{-1}$. Since $\lambda\ne0$, we obtain

$$
\boxed{A^{-1}\mathbf v=\frac1\lambda\mathbf v}\tag{53}
$$

### Linear independence of eigenvectors

Let $A\mathbf v_1=\lambda_1\mathbf v_1$ and $A\mathbf v_2=\lambda_2\mathbf v_2$, where $\lambda_1\ne\lambda_2$. Assume

$$
c_1\mathbf v_1+c_2\mathbf v_2=0\tag{54}
$$

Applying $A$ gives

$$
c_1\lambda_1\mathbf v_1+c_2\lambda_2\mathbf v_2=0\tag{55}
$$

Subtract $\lambda_2$ times equation (54) from equation (55): $c_1(\lambda_1-\lambda_2)\mathbf v_1=0$. Since the eigenvalue difference and eigenvector are nonzero, $c_1=0$. Substitution in (54) gives $c_2=0$. The eigenvectors are independent. This result extends to any set corresponding to distinct eigenvalues.

### Repeated eigenvalues and degeneracy

When an eigenvalue has more than one independent eigenvector, it is called degenerate. For $A=\operatorname{diag}(2,2)$, the characteristic equation is $(2-\lambda)^2=0$, and every nonzero vector is an eigenvector. Two independent ones may be chosen.

However, for $B=\begin{pmatrix}2&1\\0&2\end{pmatrix}$, the same characteristic equation gives the repeated eigenvalue 2. The equation $(B-2I)\mathbf v=0$ is

$$
\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=0
$$

It requires $y=0$. Hence there is only one independent eigenvector. Repeated eigenvalues need not provide enough independent eigenvectors to form a basis.

## Eigenvalues and eigenvectors of Hermitian matrices

### Reality of the eigenvalues

Let $A^\dagger=A$ and

$$
A\mathbf v=\lambda\mathbf v\tag{56}
$$

Multiply from the left by $\mathbf v^\dagger$:

$$
\mathbf v^\dagger A\mathbf v=\lambda\mathbf v^\dagger\mathbf v\tag{57}
$$

Taking the adjoint of (56) gives $\mathbf v^\dagger A^\dagger=\lambda^*\mathbf v^\dagger$. Since $A^\dagger=A$, multiplying by $\mathbf v$ gives

$$
\mathbf v^\dagger A\mathbf v=\lambda^*\mathbf v^\dagger\mathbf v\tag{58}
$$

Comparing (57) and (58), $(\lambda-\lambda^*)\mathbf v^\dagger\mathbf v=0$. Since $\mathbf v^\dagger\mathbf v>0$, $\boxed{\lambda=\lambda^*}$. All eigenvalues are real, as required for measured values of observables in quantum mechanics.

### Orthogonality of eigenvectors corresponding to distinct eigenvalues

Let

$$
A\mathbf u=\lambda\mathbf u\tag{59}
$$

$$
A\mathbf v=\mu\mathbf v\tag{60}
$$

with $\lambda\ne\mu$. Multiplying (60) from the left by $\mathbf u^\dagger$,

$$
\mathbf u^\dagger A\mathbf v=\mu\mathbf u^\dagger\mathbf v\tag{61}
$$

Taking the adjoint of (59) and using $A^\dagger=A$, $\lambda^*=\lambda$, we obtain $\mathbf u^\dagger A=\lambda\mathbf u^\dagger$. Multiplying by $\mathbf v$ gives

$$
\mathbf u^\dagger A\mathbf v=\lambda\mathbf u^\dagger\mathbf v\tag{62}
$$

Comparing gives $(\lambda-\mu)\mathbf u^\dagger\mathbf v=0$. Hence

$$
\boxed{\mathbf u^\dagger\mathbf v=0}\tag{63}
$$

Independent eigenvectors within a degenerate eigenspace can be orthogonalised. A Hermitian matrix possesses a complete orthonormal basis of eigenvectors.

**Worked example.** For $A=\begin{pmatrix}2&i\\-i&2\end{pmatrix}$,

$$
\det(A-\lambda I)=(2-\lambda)^2-i(-i)=(2-\lambda)^2-1=0
$$

Hence $\lambda_1=1$, $\lambda_2=3$. For the first eigenvalue, $x+iy=0$, so choose $x=-i,y=1$. For the second, $-x+iy=0$, so choose $x=i,y=1$. The normalised eigenvectors are

$$
\boxed{\mathbf e_1=\frac1{\sqrt2}\begin{pmatrix}-i\\1\end{pmatrix},\quad\mathbf e_2=\frac1{\sqrt2}\begin{pmatrix}i\\1\end{pmatrix}}
$$

Their inner product is $(i^2+1)/2=0$.

## Eigenvalues and eigenvectors of anti-Hermitian matrices

For $A^\dagger=-A$ and $A\mathbf v=\lambda\mathbf v$,

$$
\mathbf v^\dagger A\mathbf v=\lambda\mathbf v^\dagger\mathbf v\tag{64}
$$

Taking the adjoint of the eigenvalue equation gives $-\mathbf v^\dagger A=\lambda^*\mathbf v^\dagger$. Multiplying by $\mathbf v$ and substituting (64),

$$
-\lambda\mathbf v^\dagger\mathbf v=\lambda^*\mathbf v^\dagger\mathbf v
$$

Since $\mathbf v^\dagger\mathbf v>0$,

$$
\boxed{\lambda=-\lambda^*}\tag{65}
$$

Thus the eigenvalues are purely imaginary or zero. Multiplying $A$ by $i$ gives a Hermitian matrix with the same eigenvectors, so distinct eigenvalues have orthogonal eigenvectors and a complete orthonormal basis can be chosen.

**Worked example.** For $A=\begin{pmatrix}0&2\\-2&0\end{pmatrix}$,

$$
\det(A-\lambda I)=\lambda^2+4=0\quad\Rightarrow\quad\boxed{\lambda=\pm2i}
$$

## Eigenvalues and eigenvectors of unitary matrices

Let $U$ be unitary, and

$$
U\mathbf v=\lambda\mathbf v\tag{66}
$$

A unitary transformation preserves the norm. Hence $\|U\mathbf v\|^2=\|\mathbf v\|^2=|\lambda|^2\|\mathbf v\|^2$. Dividing by the positive norm squared,

$$
\boxed{|\lambda|=1}\tag{67}
$$

Such an eigenvalue may be written as $e^{i\theta}$ with real $\theta$.

For distinct eigenvalues $\lambda,\mu$ with eigenvectors $\mathbf u,\mathbf v$, preservation of the inner product gives

$$
\begin{aligned}\langle\mathbf u,\mathbf v\rangle&=\langle U\mathbf u,U\mathbf v\rangle\\&=\lambda^*\mu\langle\mathbf u,\mathbf v\rangle\end{aligned}
$$

Thus $(\lambda^*\mu-1)\langle\mathbf u,\mathbf v\rangle=0$. Since $\lambda^*=1/\lambda$ and $\lambda\ne\mu$, the factor is nonzero. Therefore

$$
\boxed{\langle\mathbf u,\mathbf v\rangle=0}\tag{68}
$$

**Worked example.** For the unitary matrix $U=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, the characteristic equation is $\lambda^2+1=0$. Hence $\lambda=\pm i$, both of unit magnitude. The matrix represents a clockwise rotation by $90^\circ$.

## Eigenvalues and eigenvectors of normal matrices

Normal matrices can have arbitrary complex eigenvalues, but a complete orthonormal basis of eigenvectors can be chosen.

### Relation between eigenvectors of $A$ and $A^\dagger$

Let $A\mathbf v=\lambda\mathbf v$ and $B=A-\lambda I$. Then $B\mathbf v=0$. Since $A$ is normal, direct expansion shows that $B$ is normal, so $BB^\dagger=B^\dagger B$.

$$
\begin{aligned}\|B^\dagger\mathbf v\|^2&=\mathbf v^\dagger BB^\dagger\mathbf v\\&=\mathbf v^\dagger B^\dagger B\mathbf v\\&=\|B\mathbf v\|^2=0\end{aligned}
$$

Therefore $B^\dagger\mathbf v=0$, or $(A^\dagger-\lambda^*I)\mathbf v=0$. Hence

$$
\boxed{A^\dagger\mathbf v=\lambda^*\mathbf v}\tag{69}
$$

### Orthogonality of eigenvectors

Let $A\mathbf u=\lambda\mathbf u$ and $A\mathbf v=\mu\mathbf v$, with $\lambda\ne\mu$. From (69), $A^\dagger\mathbf u=\lambda^*\mathbf u$. Taking the adjoint gives $\mathbf u^\dagger A=\lambda\mathbf u^\dagger$. Multiplication by $\mathbf v$ gives

$$
\lambda\mathbf u^\dagger\mathbf v=\mathbf u^\dagger A\mathbf v=\mu\mathbf u^\dagger\mathbf v
$$

Since $\lambda\ne\mu$,

$$
\boxed{\mathbf u^\dagger\mathbf v=0}\tag{70}
$$

The finite-dimensional spectral theorem states that every complex normal matrix has a complete orthonormal basis of eigenvectors. The proof of the general theorem is not required here.

| Matrix type | Nature of eigenvalues | Eigenvectors for distinct eigenvalues |
|---|---|---|
| General square | Real or complex | Independent, not necessarily orthogonal |
| Hermitian | Real | Orthogonal |
| Anti-Hermitian | Purely imaginary or zero | Orthogonal |
| Unitary | Unit magnitude | Orthogonal |
| Normal | Real or complex | Orthogonal |

## Simultaneous eigenvectors

A vector satisfying $A\mathbf v=\lambda\mathbf v$ and $B\mathbf v=\mu\mathbf v$ is a simultaneous or common eigenvector. Two square matrices of the same order commute if

$$
\boxed{AB=BA}\tag{71}
$$

Their commutator is

$$
\boxed{[A,B]=AB-BA}\tag{72}
$$

Suppose $AB=BA$ and $A\mathbf v=\lambda\mathbf v$. Apply $B$ to this equation and use commutation:

$$
\boxed{A(B\mathbf v)=\lambda(B\mathbf v)}\tag{73}
$$

If $B\mathbf v\ne0$, it is another eigenvector of $A$ with the same eigenvalue. If the eigenvalue is nondegenerate, $B\mathbf v=\mu\mathbf v$. This also holds if $B\mathbf v=0$, with $\mu=0$. Thus every eigenvector of $A$ with nondegenerate eigenvalue is a common eigenvector. In degenerate eigenspaces a suitable choice may be necessary. Two commuting Hermitian matrices always admit a complete common orthonormal eigenbasis.

Conversely, if $A$ and $B$ share a complete basis of eigenvectors $\mathbf v_i$, then $AB\mathbf v_i=\mu_i\lambda_i\mathbf v_i=BA\mathbf v_i$. Hence $AB=BA$ on the entire space. One common eigenvector alone is not sufficient to establish commutation.

In quantum mechanics, commuting Hermitian observables can have definite values simultaneously in a common eigenstate.

**Worked example.** Let

$$
A=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad B=\begin{pmatrix}4&3\\3&4\end{pmatrix}
$$

$$
AB=BA=\begin{pmatrix}11&10\\10&11\end{pmatrix}
$$

The eigenvectors $(1,1)^T$ and $(1,-1)^T$ of $A$ have eigenvalues 3 and 1, respectively. Applying $B$ to them gives $7(1,1)^T$ and $(1,-1)^T$. Their normalised forms are

$$
\mathbf e_1=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\quad\mathbf e_2=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}
$$

| Common eigenvector | Eigenvalue of $A$ | Eigenvalue of $B$ |
|---|---:|---:|
| $\mathbf e_1$ | 3 | 7 |
| $\mathbf e_2$ | 1 | 1 |

## Change of basis

Let the original basis be $\mathcal E=\{\mathbf e_1,\ldots,\mathbf e_n\}$ and the new basis be $\mathcal F=\{\mathbf f_1,\ldots,\mathbf f_n\}$. Each new basis vector is a linear combination of the original basis:

$$
\mathbf f_j=\sum_i p_{ij}\mathbf e_i\tag{74}
$$

The change-of-basis matrix $P=(p_{ij})$ contains the new basis vectors as columns expressed in the old basis. It is nonsingular since those vectors are independent.

Let $X=(x_i)$ and $X'=(x'_j)$ denote the components of the same vector in the two bases. Then

$$
\mathbf v=\sum_i x_i\mathbf e_i=\sum_j x'_j\mathbf f_j
$$

Substitute (74) and rearrange:

$$
\mathbf v=\sum_i\left(\sum_j p_{ij}x'_j\right)\mathbf e_i
$$

Comparing coefficients gives $x_i=\sum_jp_{ij}x'_j$, or

$$
\boxed{X=PX'}\tag{75}
$$

Multiplying by $P^{-1}$,

$$
\boxed{X'=P^{-1}X}\tag{76}
$$

If the two bases are orthonormal, $P^\dagger P=I$. Hence

$$
\boxed{X'=P^\dagger X}\tag{77}
$$

For real orthonormal bases, $P^{-1}=P^T$.

**Worked example.** Find the components of $(5,1)^T$ in the basis $(1,1)^T,(1,-1)^T$.

$$
P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad P^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}
$$

$$
X'=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}5\\1\end{pmatrix}=\boxed{\begin{pmatrix}3\\2\end{pmatrix}}
$$

The same vector is $3\mathbf f_1+2\mathbf f_2$.

## Similarity transformations

A linear operator may be represented by different matrices in different bases. Suppose in the original basis

$$
Y=AX\tag{78}
$$

Using $X=PX'$ and $Y=PY'$ gives $PY'=APX'$. Multiplying by $P^{-1}$ gives $Y'=P^{-1}APX'$. Comparing with $Y'=A'X'$,

$$
\boxed{A'=P^{-1}AP}\tag{79}
$$

This is a similarity transformation. The two matrices represent the same operator in different bases. If $P$ is unitary,

$$
\boxed{A'=P^\dagger AP}\tag{80}
$$

For a real orthogonal transformation, $A'=P^TAP$.

## Properties of similar matrices

### Trace

Using cyclic invariance,

$$
\operatorname{Tr}(P^{-1}AP)=\operatorname{Tr}(APP^{-1})=\operatorname{Tr}(A)
$$

$$
\boxed{\operatorname{Tr}(A')=\operatorname{Tr}(A)}\tag{81}
$$

### Determinant

$$
\det A'=\det(P^{-1})\det A\det P=\frac1{\det P}\det A\det P
$$

$$
\boxed{\det A'=\det A}\tag{82}
$$

### Eigenvalues

Since $I=P^{-1}IP$,

$$
A'-\lambda I=P^{-1}(A-\lambda I)P
$$

Taking determinants, the factors $\det P^{-1}$ and $\det P$ cancel. Hence

$$
\boxed{\det(A'-\lambda I)=\det(A-\lambda I)}\tag{83}
$$

The characteristic equations and therefore the eigenvalues (including multiplicities) are identical. If $A\mathbf v=\lambda\mathbf v$, multiplication by $P^{-1}$ gives

$$
(P^{-1}AP)(P^{-1}\mathbf v)=\lambda P^{-1}\mathbf v
$$

Writing $\mathbf v'=P^{-1}\mathbf v$,

$$
\boxed{A'\mathbf v'=\lambda\mathbf v'}\tag{84}
$$

The eigenvector components change, but its eigenvalue remains unchanged.

## Diagonalisation of matrices

A square matrix is diagonalisable if a nonsingular matrix $P$ exists such that

$$
\boxed{P^{-1}AP=D}\tag{85}
$$

where $D$ is diagonal. If $A$ of order $n$ has $n$ independent eigenvectors $\mathbf v_i$ with eigenvalues $\lambda_i$, construct

$$
\boxed{P=(\mathbf v_1\ \mathbf v_2\ \cdots\ \mathbf v_n)}\tag{86}
$$

Then

$$
AP=(A\mathbf v_1\ A\mathbf v_2\ \cdots\ A\mathbf v_n)=(\lambda_1\mathbf v_1\ \lambda_2\mathbf v_2\ \cdots\ \lambda_n\mathbf v_n)
$$

With $D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$, this is $AP=PD$. Multiplying by $P^{-1}$ gives

$$
\boxed{P^{-1}AP=D}\tag{87}
$$

A matrix of order $n$ is diagonalisable if and only if it possesses $n$ independent eigenvectors. A matrix with $n$ distinct eigenvalues is therefore diagonalisable over the complex numbers. Repeated eigenvalues may or may not allow diagonalisation. For example, $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ has only one independent eigenvector and is not diagonalisable.

**Worked example.** Diagonalise $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. As calculated earlier, the eigenvalues are 5 and 2, and their eigenvectors are $(1,1)^T$ and $(1,-2)^T$.

$$
P=\begin{pmatrix}1&1\\1&-2\end{pmatrix},\quad P^{-1}=\frac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}
$$

$$
AP=\begin{pmatrix}5&2\\5&-4\end{pmatrix}
$$

$$
P^{-1}AP=\frac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}\begin{pmatrix}5&2\\5&-4\end{pmatrix}=\boxed{\begin{pmatrix}5&0\\0&2\end{pmatrix}}
$$

## Unitary diagonalisation of normal matrices

A normal matrix possesses an orthonormal eigenbasis. Form $U$ with these eigenvectors as its columns. Then $U^\dagger U=I$, so $U^{-1}=U^\dagger$. Thus

$$
\boxed{U^\dagger AU=D}\tag{88}
$$

Every normal matrix can be unitarily diagonalised, and conversely a unitarily diagonalisable matrix is normal. Hermitian, anti-Hermitian and unitary matrices are all normal and can therefore be unitarily diagonalised. Their diagonal entries are real, purely imaginary or zero, and of unit magnitude respectively.

A real symmetric matrix admits a real orthonormal eigenbasis and can be orthogonally diagonalised:

$$
\boxed{Q^TAQ=D}\tag{89}
$$

This is useful in principal axes, moments of inertia and normal modes.

**Worked example.** Diagonalise $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. The eigenvalues are 3 and 1 with normalised eigenvectors $(1,1)^T/\sqrt2$ and $(1,-1)^T/\sqrt2$. Hence

$$
Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad AQ=\frac1{\sqrt2}\begin{pmatrix}3&1\\3&-1\end{pmatrix}
$$

$$
Q^TAQ=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3&1\\3&-1\end{pmatrix}=\boxed{\begin{pmatrix}3&0\\0&1\end{pmatrix}}
$$

## Application of diagonalisation to powers of matrices

From $P^{-1}AP=D$,

$$
\boxed{A=PDP^{-1}}\tag{90}
$$

Hence $A^2=(PDP^{-1})(PDP^{-1})=PD(P^{-1}P)DP^{-1}=PD^2P^{-1}$. Similarly for positive integers $k$,

$$
\boxed{A^k=PD^kP^{-1}}\tag{91}
$$

where $D^k=\operatorname{diag}(\lambda_1^k,\ldots,\lambda_n^k)$. This simplifies repeated matrix multiplication.

**Worked example.** For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, use the orthogonal diagonalisation above. $D^3=\operatorname{diag}(27,1)$.

$$
\begin{aligned}A^3&=QD^3Q^T\\&=\frac12\begin{pmatrix}27&1\\27&-1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\\&=\frac12\begin{pmatrix}28&26\\26&28\end{pmatrix}\end{aligned}
$$

$$
\boxed{A^3=\begin{pmatrix}14&13\\13&14\end{pmatrix}}
$$

## Questions

### Short Answer Questions (3 Marks)

1. Define a matrix. Explain the meaning of the order of a matrix.
2. Distinguish between a square matrix, a zero matrix and an identity matrix.
3. State the condition for multiplication of two matrices.
4. Explain why matrix multiplication is not generally commutative.
5. Define the direct sum of two matrices.
6. Define the direct product of two matrices. State the order of the resulting matrix.
7. Distinguish between the direct sum and direct product of matrices.
8. Define the transpose of a matrix and state its important properties.
9. Define the complex conjugate and conjugate transpose of a matrix.
10. Write the rules for the transpose and conjugate transpose of a product of matrices.
11. Express the inner product of two complex vectors using matrix notation.
12. Define the trace of a matrix. State its important properties.
13. State any four important properties of determinants.
14. Define the minor and cofactor of a matrix element.
15. Distinguish between singular and nonsingular matrices.
16. Define the inverse of a matrix. State the condition for its existence.
17. Distinguish between the classical adjoint and Hermitian adjoint of a matrix.
18. Write the expression for the inverse of a matrix of order 2.
19. State the three elementary row operations.
20. Define the rank of a matrix.
21. What is row echelon form? How is it used to determine rank?
22. Write a system of simultaneous linear equations in matrix form and explain the symbols.
23. State the rank condition for the consistency of simultaneous linear equations.
24. Distinguish between homogeneous and nonhomogeneous systems of linear equations.
25. State the condition for a homogeneous system of $n$ linear equations in $n$ unknown quantities to possess a nontrivial solution.
26. Define diagonal and triangular matrices.
27. Define symmetric and antisymmetric matrices.
28. Show that the diagonal elements of an antisymmetric matrix are zero.
29. Define an orthogonal matrix. State the possible values of its determinant.
30. Define a Hermitian matrix and give an example.
31. Show that the diagonal elements of a Hermitian matrix are real.
32. Define an anti-Hermitian matrix. What is the nature of its diagonal elements?
33. Define a unitary matrix. State the magnitude of its determinant.
34. Define a normal matrix and give two examples.
35. Show that every Hermitian matrix is normal.
36. Define an eigenvalue and an eigenvector of a matrix.
37. Write the characteristic equation of a square matrix.
38. Why must an eigenvector be nonzero?
39. Write the relations connecting the eigenvalues of a matrix with its trace and determinant.
40. If $\lambda$ is an eigenvalue of a nonsingular matrix $A$, what are the corresponding eigenvalues of $A^2$ and $A^{-1}$?
41. What is meant by a degenerate eigenvalue?
42. State the important properties of the eigenvalues and eigenvectors of a Hermitian matrix.
43. What is the nature of the eigenvalues of an anti-Hermitian matrix?
44. What is the nature of the eigenvalues of a unitary matrix?
45. Define simultaneous eigenvectors and commuting matrices.
46. Define the commutator of two matrices.
47. What is a change-of-basis matrix?
48. Write the relation between the components of a vector in two different bases.
49. Define a similarity transformation.
50. State the important properties common to similar matrices.
51. What is meant by diagonalisation of a matrix?
52. State the condition for a square matrix to be diagonalisable.
53. Distinguish between ordinary diagonalisation and unitary diagonalisation.
54. Write the diagonalisation relation for a real symmetric matrix.
55. Calculate the trace and determinant of $A=\begin{pmatrix}3&2\\1&4\end{pmatrix}$.
56. Obtain the conjugate transpose of $A=\begin{pmatrix}1+i&2i\\3&4-i\end{pmatrix}$.
57. Find the inverse of $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$.
58. Determine the rank of $A=\begin{pmatrix}1&2\\3&6\end{pmatrix}$.
59. Determine whether $A=\begin{pmatrix}2&i\\-i&3\end{pmatrix}$ is Hermitian.
60. Find the eigenvalues of $A=\begin{pmatrix}2&3\\0&5\end{pmatrix}$.
61. Find the eigenvalues of $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.
62. A matrix has eigenvalues 2, 3 and 4. Calculate its trace and determinant.

### Short Essay Questions (5 Marks)

1. Explain matrix multiplication and its important properties with suitable examples.
2. Define the direct sum and direct product of matrices. Illustrate each with two matrices of order 2.
3. Explain the transpose and complex conjugate of a matrix with examples.
4. Define the conjugate transpose of a matrix and state its important properties.
5. Define the trace of a matrix and show that $\operatorname{Tr}(AB)=\operatorname{Tr}(BA)$.
6. Explain minors and cofactors and describe the evaluation of a determinant of order 3.
7. Define the inverse of a matrix and obtain its expression using the adjugate.
8. Explain the Gauss–Jordan method for finding the inverse of a matrix.
9. Define the rank of a matrix. Explain its determination using elementary row operations.
10. Explain the solution of simultaneous linear equations using the inverse matrix method.
11. Explain Gaussian elimination for solving simultaneous linear equations.
12. Explain the rank conditions for a system of linear equations to possess a unique solution, infinitely many solutions or no solution.
13. Explain homogeneous linear equations and state the condition for the existence of nontrivial solutions.
14. Show that any square matrix can be expressed as the sum of a symmetric and an antisymmetric matrix.
15. Define an orthogonal matrix. Show that its determinant is either $+1$ or $-1$.
16. Show that an orthogonal transformation preserves the lengths and inner products of real vectors.
17. Define Hermitian and anti-Hermitian matrices. State their important properties with examples.
18. Show that any square complex matrix can be expressed as the sum of a Hermitian and an anti-Hermitian matrix.
19. Define a unitary matrix. Show that a unitary transformation preserves the inner product of complex vectors.
20. Define a normal matrix. Show that Hermitian, anti-Hermitian and unitary matrices are normal.
21. Define eigenvalues and eigenvectors and obtain the characteristic equation of a square matrix.
22. Show that eigenvectors corresponding to distinct eigenvalues are linearly independent.
23. Establish the relations between the eigenvalues, trace and determinant of a matrix of order 2.
24. Prove that the eigenvalues of a Hermitian matrix are real.
25. Show that eigenvectors of a Hermitian matrix corresponding to distinct eigenvalues are orthogonal.
26. Show that the eigenvalues of an anti-Hermitian matrix are purely imaginary or zero.
27. Prove that the eigenvalues of a unitary matrix have unit magnitude.
28. Explain the important properties of the eigenvalues and eigenvectors of normal matrices.
29. Explain the concept of simultaneous eigenvectors and their relation to commuting matrices.
30. Obtain the relation between the components of a vector in two different bases.
31. Derive the similarity transformation $A'=P^{-1}AP$.
32. Show that similar matrices have identical traces.
33. Show that similar matrices have identical determinants.
34. Prove that similar matrices have the same eigenvalues.
35. Explain the procedure for diagonalising a matrix using its eigenvectors.
36. Explain the conditions under which a matrix can be diagonalised by a unitary or orthogonal transformation.
37. **Problem:** For $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\2&3\end{pmatrix}$, calculate $AB$ and $BA$.
38. **Problem:** For $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\2&3\end{pmatrix}$, calculate $A\oplus B$ and $A\otimes B$.
39. **Problem:** Evaluate the determinant and obtain the inverse of $A=\begin{pmatrix}1&2&0\\0&1&1\\1&0&1\end{pmatrix}$.
40. **Problem:** Find the rank of $A=\begin{pmatrix}1&2&3\\2&4&6\\3&5&8\end{pmatrix}$ using elementary row operations.
41. **Problem:** Solve $3x+2y=12$, $x-y=-1$ using the inverse matrix method.
42. **Problem:** Determine the consistency of $x+y+z=3$, $2x+2y+2z=6$, $x-y+z=1$ and obtain their general solution.
43. **Problem:** Resolve $A=\begin{pmatrix}2&5\\-1&4\end{pmatrix}$ into its symmetric and antisymmetric parts.
44. **Problem:** Show that $Q=\frac1{13}\begin{pmatrix}5&-12\\12&5\end{pmatrix}$ is orthogonal. Obtain its inverse.
45. **Problem:** Express $A=\begin{pmatrix}1+i&2+i\\3&4-i\end{pmatrix}$ as the sum of a Hermitian and an anti-Hermitian matrix.
46. **Problem:** Show that $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\i&-i\end{pmatrix}$ is unitary.
47. **Problem:** Calculate the eigenvalues and eigenvectors of $A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$.
48. **Problem:** Obtain the eigenvalues and corresponding eigenvectors of $A=\begin{pmatrix}1&2\\3&2\end{pmatrix}$.
49. **Problem:** Find the eigenvalues and normalised eigenvectors of $A=\begin{pmatrix}3&2i\\-2i&3\end{pmatrix}$.
50. **Problem:** Determine the eigenvalues of $A=\begin{pmatrix}0&3\\-3&0\end{pmatrix}$ and verify that they satisfy the property of anti-Hermitian eigenvalues.
51. **Problem:** Determine the eigenvalues and the number of linearly independent eigenvectors of $A=\begin{pmatrix}4&1\\0&4\end{pmatrix}$. Hence, determine whether the matrix is diagonalisable.
52. **Problem:** Show that $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$ and $B=\begin{pmatrix}5&2\\2&5\end{pmatrix}$ commute. Obtain their simultaneous eigenvectors.
53. **Problem:** Find the components of the vector $(4,5)$ relative to the basis vectors $(1,1)$ and $(2,-1)$ using a change-of-basis matrix.
54. **Problem:** Diagonalise $A=\begin{pmatrix}5&2\\0&3\end{pmatrix}$.
55. **Problem:** Obtain a real orthogonal matrix that diagonalises $A=\begin{pmatrix}4&2\\2&4\end{pmatrix}$.
56. Explain the important properties of determinants of square matrices.
57. Explain why a repeated eigenvalue need not provide as many linearly independent eigenvectors as its multiplicity. Illustrate with a matrix of order 2.
58. Explain the physical significance of the real eigenvalues and orthogonal eigenvectors of Hermitian matrices in quantum mechanics.
59. Show that eigenvectors of a normal matrix corresponding to distinct eigenvalues are orthogonal.
60. Show that if two matrices commute, an eigenvector belonging to a nondegenerate eigenvalue of one matrix is also an eigenvector of the other.
61. **Problem:** Find the determinant and inverse of $A=\begin{pmatrix}2&1&0\\1&2&1\\0&1&2\end{pmatrix}$.
62. **Problem:** Solve $AX=(4,8,8)^T$ using the given inverse $A^{-1}=\frac14\begin{pmatrix}3&-2&1\\-2&4&-2\\1&-2&3\end{pmatrix}$.
63. **Problem:** Solve $x+2y+z=7$, $2x+y+3z=10$, $3x+4y+2z=15$ using Gaussian elimination.
64. **Problem:** Determine the ranks of the coefficient and augmented matrices of $x+2y+z=7$, $2x+y+3z=10$, $3x+4y+2z=15$. State the nature of the solution.
65. **Problem:** Verify that $A=\begin{pmatrix}2&i\\-i&2\end{pmatrix}$ is Hermitian and find its eigenvalues.
66. **Problem:** For $A=\begin{pmatrix}2&i\\-i&2\end{pmatrix}$ with eigenvalues 1 and 3, obtain normalised eigenvectors and hence a unitary matrix that diagonalises it.
67. **Problem:** Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}2&1&0\\0&3&1\\0&0&4\end{pmatrix}$.
68. **Problem:** Given $A=\begin{pmatrix}2&1&0\\0&3&1\\0&0&4\end{pmatrix}$ and its eigenvectors $(1,0,0)^T$, $(1,1,0)^T$ and $(1,2,2)^T$, construct $P$ and obtain $P^{-1}AP$.
69. **Problem:** Find the eigenvalues and orthonormal eigenvectors of $A=\begin{pmatrix}5&2\\2&5\end{pmatrix}$.
70. **Problem:** Given $A=PDP^T$ with $P=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $D=\begin{pmatrix}7&0\\0&3\end{pmatrix}$, calculate $A^3$ by diagonalisation.
71. **Problem:** Verify that $A=\begin{pmatrix}4&1\\1&4\end{pmatrix}$ and $B=\begin{pmatrix}3&2\\2&3\end{pmatrix}$ commute. Obtain their common orthonormal eigenvectors.
72. **Problem:** Given the common orthonormal eigenvectors $\frac1{\sqrt2}(1,1)^T$ and $\frac1{\sqrt2}(1,-1)^T$, obtain the diagonal forms of $A=\begin{pmatrix}4&1\\1&4\end{pmatrix}$ and $B=\begin{pmatrix}3&2\\2&3\end{pmatrix}$ under the same orthogonal transformation.
