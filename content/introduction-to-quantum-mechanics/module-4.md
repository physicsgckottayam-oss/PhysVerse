---
course: Introduction to Quantum Mechanics
module: 4
title: Hilbert Spaces and Interpretation
---

# Module 4: Hilbert Spaces and Interpretation

In the preceding module, we described vectors, inner products, linear transformations and Hermitian operators. These concepts form the mathematical basis of quantum mechanics. We shall now use them to describe quantum states, physical observables and the results of measurements.

In ordinary mechanics, the state of a particle is specified by its position and momentum. In quantum mechanics, the state is described by a vector in a suitable space of states. A measurement of a physical quantity may give different results even when the experiment is repeated on identically prepared systems. The state vector determines the probabilities of these results.

## 4.1 Operators as linear transformations

### Quantum mechanical operators

An operator is a mathematical rule that acts on a state vector or wavefunction to produce another vector or function. The operators used in quantum mechanics are linear.

Recall that linearity means

$$
\boxed{\hat A(a\psi+b\phi)=a\hat A\psi+b\hat A\phi.}\tag{1}
$$

Here $a$ and $b$ are complex constants and $\psi$ and $\phi$ are functions in the domain of $\hat A$. The domain is the set of functions on which the operation is defined. For example, a differentiation operator requires functions possessing suitable derivatives.

In the position representation for a particle moving along the $x$-axis, the action of some important operators is as follows.

| Physical quantity | Operator | Action on $\psi(x)$ |
|---|---|---|
| Position | $\hat x=x$ | $x\psi(x)$ |
| Momentum | $\hat p=-i\hbar\dfrac{d}{dx}$ | $-i\hbar\dfrac{d\psi}{dx}$ |
| Kinetic energy | $\hat T=\dfrac{\hat p^2}{2m}$ | $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2}$ |
| Potential energy | $\hat V=V(x)$ | $V(x)\psi(x)$ |
| Total energy | $\hat H=\hat T+\hat V$ | $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2}+V(x)\psi(x)$ |

Here $m$ is the mass of the particle and $\hbar=h/(2\pi)$. The quantities represented by these operators have their usual SI units: metre for position, kilogram metre per second for momentum and joule for energy.

The same operator may be represented by a matrix in an appropriate basis, as explained in Module 3. In the position representation it is often more convenient to write it as a multiplication or differentiation operation.

### Worked example

Find the result of applying the momentum operator and the kinetic energy operator to the function $\psi(x)=Ce^{ikx}$, where $C$ is constant and $k$ is a real wave number.

Applying the momentum operator,

$$
\hat p\psi=-i\hbar\frac{d}{dx}(Ce^{ikx})=-i\hbar(ik)Ce^{ikx}.
$$

Since $-i\times i=1$,

$$
\boxed{\hat p\psi=\hbar k\psi.}
$$

Thus the function is a momentum eigenfunction with eigenvalue $p=\hbar k$.

Applying the kinetic energy operator,

$$
\hat T\psi=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}(Ce^{ikx}).
$$

The second derivative is $-k^2Ce^{ikx}$. Therefore,

$$
\boxed{\hat T\psi=\frac{\hbar^2k^2}{2m}\psi.}
$$

The kinetic energy eigenvalue is $p^2/(2m)$. A plane wave on the whole real line is an idealised momentum eigenfunction; it is not a normalisable state of a localised particle.

### Operator products and commutators

Recall that the product $\hat A\hat B$ means that $\hat B$ acts first and $\hat A$ acts on the result. The commutator is

$$
[\hat A,\hat B]=\hat A\hat B-\hat B\hat A.
$$

The result of an operator product must be determined by its action on a function. For example, differentiation of a product requires the product rule.

### Commutator of position and momentum

We shall calculate $[\hat x,\hat p]$ for a particle in one dimension.

Let $\psi(x)$ be a sufficiently differentiable test function. Then

$$
\hat x\hat p\psi=x\left(-i\hbar\frac{d\psi}{dx}\right)=-i\hbar x\frac{d\psi}{dx}.
$$

In the reverse order,

$$
\hat p\hat x\psi=-i\hbar\frac{d}{dx}(x\psi).
$$

Using the product rule,

$$
\hat p\hat x\psi=-i\hbar\left(\psi+x\frac{d\psi}{dx}\right).
$$

Subtracting,

$$
\begin{aligned}
[\hat x,\hat p]\psi&=-i\hbar x\frac{d\psi}{dx}+i\hbar\left(\psi+x\frac{d\psi}{dx}\right)\\
&=i\hbar\psi.
\end{aligned}
$$

Since the result holds for an arbitrary function in the common domain,

$$
\boxed{[\hat x,\hat p]=i\hbar\hat I.}\tag{2}
$$

The identity operator $\hat I$ is often omitted, and the result is written as $[\hat x,\hat p]=i\hbar$. Thus position and momentum do not commute. This relation is the fundamental commutation relation used in deriving the position–momentum uncertainty principle.

### Hermitian operators acting on functions

For an operator acting on functions, the Hermitian condition takes the form

$$
\boxed{\int \phi^*(x)\hat A\psi(x)\,dx=\int [\hat A\phi(x)]^*\psi(x)\,dx.}\tag{3}
$$

The integration limits depend on the region of motion of the particle. A differential operator satisfies this condition only with suitable boundary conditions. Physical observables are represented by self-adjoint operators, for which the domain of the operator and that of its adjoint agree. For the standard examples considered here, we use the usual physical domains and boundary conditions.

**Position operator.** Since $x$ is real,

$$
\langle\phi|\hat x\psi\rangle=\int \phi^* x\psi\,dx=\int (x\phi)^*\psi\,dx=\langle\hat x\phi|\psi\rangle.
$$

Thus the position operator is Hermitian on its appropriate domain.

**Momentum operator.** To verify the Hermitian condition for momentum on the real line, take suitably differentiable functions $\phi$ and $\psi$ that vanish sufficiently rapidly at infinity.

$$
\langle\phi|\hat p\psi\rangle=-i\hbar\int_{-\infty}^{\infty}\phi^*\frac{d\psi}{dx}\,dx.
$$

Integrating by parts,

$$
\langle\phi|\hat p\psi\rangle=-i\hbar[\phi^*\psi]_{-\infty}^{\infty}+i\hbar\int_{-\infty}^{\infty}\frac{d\phi^*}{dx}\psi\,dx.
$$

The boundary term vanishes because of the assumed behaviour of the functions at infinity. Hence

$$
\begin{aligned}
\langle\phi|\hat p\psi\rangle&=\int_{-\infty}^{\infty}\left(-i\hbar\frac{d\phi}{dx}\right)^*\psi\,dx\\
&=\langle\hat p\phi|\psi\rangle.
\end{aligned}
$$

Thus the momentum operator satisfies the Hermitian condition. The standard momentum operator on the whole real line is self-adjoint with its appropriate domain. The boundary conditions are important; the same conclusion cannot be obtained merely from the formal differential expression on every possible interval.

### Eigenfunctions and eigenvalues of operators

If the application of an operator to a nonzero function produces the same function multiplied by a constant, the function is called an eigenfunction of the operator.

$$
\boxed{\hat A u_n=a_nu_n.}\tag{4}
$$

The constant $a_n$ is the eigenvalue. For a Hermitian operator, its eigenvalues are real and eigenfunctions corresponding to distinct eigenvalues are orthogonal, as discussed in Module 3.

For example, the stationary states of a particle in an infinite well are eigenfunctions of the Hamiltonian. Their eigenvalues are the allowed energies. It is this eigenvalue property that connects the operator formalism with physical measurements.

## 4.2 Hilbert space

### Meaning of Hilbert space

A Hilbert space is a vector space equipped with an inner product and complete with respect to the norm defined by that inner product. Completeness means that a sequence of vectors that approaches a limit in the norm of the space has its limit in the same space. More precisely, every Cauchy sequence in the space converges to a vector in that space.

The completeness condition ensures that limits of convergent expansions in basis vectors are still legitimate vectors of the space. Quantum mechanical states are represented by vectors in a complex Hilbert space.

A Hilbert space can be finite-dimensional or infinite-dimensional. A two-state system may be represented by $\mathbb C^2$. The state of a particle moving along a line requires an infinite-dimensional space.

### Square-integrable functions

For a particle moving along the $x$-axis, the state is represented in the position representation by a wavefunction $\psi(x)$. The total probability of finding the particle somewhere on the line must be one:

$$
\int_{-\infty}^{\infty}|\psi(x)|^2\,dx=1.
$$

A function $f(x)$ is called square-integrable if

$$
\boxed{\int_{-\infty}^{\infty}|f(x)|^2\,dx<\infty.}\tag{5}
$$

The Hilbert space of square-integrable complex functions on the real line is denoted by $L^2(\mathbb R)$. Functions that differ only on sets of zero measure represent the same vector in this space. Its inner product is

$$
\boxed{\langle\phi|\psi\rangle=\int_{-\infty}^{\infty}\phi^*(x)\psi(x)\,dx.}\tag{6}
$$

The physical wavefunctions under consideration must also satisfy any conditions required for the operators being applied to them. Square-integrability alone does not guarantee that every derivative or expectation value exists.

For a particle confined to a finite interval $[a,b]$, the corresponding space is $L^2([a,b])$. The integration limits are then $a$ and $b$.

### State vector and wavefunction

The state of a system is described by a ket $|\psi\rangle$. The wavefunction $\psi(x)$ is a representation of this ket in the position basis. It is often written as

$$
\boxed{\psi(x)=\langle x|\psi\rangle.}\tag{7}
$$

Here $|x\rangle$ denotes an idealised position eigenket. The quantity $\langle x|\psi\rangle$ is the probability amplitude for position. For a continuous variable, its modulus squared is a probability density rather than a probability at one exact point.

The same state can be described using a different basis, such as a basis of energy eigenstates. The physical state is unchanged by this change of representation.

A normalised ket satisfies

$$
\boxed{\langle\psi|\psi\rangle=1.}\tag{8}
$$

Multiplication of the entire state by a constant phase factor $e^{i\alpha}$ leaves all measurement probabilities unchanged. Thus $|\psi\rangle$ and $e^{i\alpha}|\psi\rangle$ represent the same physical pure state. In a superposition, however, relative phases between components can affect measurement probabilities.

### Orthonormal basis and completeness relation

Consider a complete orthonormal discrete basis $\{|n\rangle\}$. The orthonormality condition is

$$
\langle m|n\rangle=\delta_{mn}.
$$

Any state can be written as

$$
|\psi\rangle=\sum_n c_n|n\rangle,\qquad c_n=\langle n|\psi\rangle.
$$

The outer product $|n\rangle\langle n|$ is an operator. Acting on $|\psi\rangle$, it produces the component of the state along $|n\rangle$:

$$
(|n\rangle\langle n|)|\psi\rangle=|n\rangle\langle n|\psi\rangle=c_n|n\rangle.
$$

The operator $\hat P_n=|n\rangle\langle n|$ is called the projection operator onto the direction $|n\rangle$. For a normalised basis vector, $\hat P_n^2=\hat P_n$ and $\hat P_n^\dagger=\hat P_n$.

Summing the projections over the complete basis gives the original state:

$$
\left(\sum_n|n\rangle\langle n|\right)|\psi\rangle=|\psi\rangle.
$$

Since this holds for any state,

$$
\boxed{\sum_n|n\rangle\langle n|=\hat I.}\tag{9}
$$

This is the completeness relation. It expresses the fact that the basis contains enough vectors to represent every state in the space.

### Discrete and continuous bases

An observable may have a discrete spectrum, a continuous spectrum or both. A discrete spectrum consists of distinct allowed eigenvalues, as in the energy spectrum of a particle in an infinite square well. Momentum for a free particle on the real line has a continuous spectrum.

For a continuous basis, a sum over basis vectors is replaced by an integral. For a simple nondegenerate continuous spectrum labelled by $a$, the formal expansion is

$$
|\psi\rangle=\int c(a)|a\rangle\,da,\qquad c(a)=\langle a|\psi\rangle.\tag{10}
$$

The corresponding completeness relation is

$$
\int |a\rangle\langle a|\,da=\hat I.\tag{11}
$$

The idealised eigenkets of a continuous spectrum are delta-normalised rather than normalised to unity. Their inner product is written as

$$
\langle a'|a\rangle=\delta(a'-a).
$$

The Dirac delta is a mathematical distribution characterised by the property $\int f(a)\delta(a-a_0)\,da=f(a_0)$. It plays a role similar to the Kronecker delta in a discrete basis. The physically normalised state is generally a superposition of these idealised eigenkets, not an individual continuous-spectrum eigenket.

### Worked example

Determine whether the following functions belong to $L^2(\mathbb R)$:

(a) $f(x)=e^{-\alpha|x|}$, where $\alpha>0$ has units of inverse length; (b) $g(x)=e^{ikx}$, where $k$ is real.

For the first function,

$$
\int_{-\infty}^{\infty}|f|^2dx=2\int_0^\infty e^{-2\alpha x}\,dx=\frac1\alpha.
$$

The integral is finite. Thus $f$ is square-integrable. Multiplying by $\sqrt\alpha$ gives a normalised function.

For the second function, $|e^{ikx}|^2=1$. Therefore,

$$
\int_{-\infty}^{\infty}|g|^2dx=\int_{-\infty}^{\infty}dx=\infty.
$$

Thus $g$ is not square-integrable on the whole line. It is an idealised momentum eigenfunction and can be used to construct a normalisable wave packet.

## 4.3 Generalised statistical interpretation — states and observables

### State and observable

The statistical interpretation introduced earlier relates $|\psi(x)|^2$ to the probability density of position. The same idea can be generalised to measurements of energy, momentum and other physical quantities.

A physical quantity that can be measured is called an observable. In quantum mechanics, an observable is represented by a self-adjoint operator $\hat A$. Its eigenvalues give the possible outcomes of an ideal measurement.

For an observable with a discrete, nondegenerate spectrum, let

$$
\hat A|a_n\rangle=a_n|a_n\rangle,\qquad \langle a_m|a_n\rangle=\delta_{mn}.
$$

The normalised state can be expanded in the complete orthonormal basis of these eigenstates:

$$
\boxed{|\psi\rangle=\sum_n c_n|a_n\rangle,\qquad c_n=\langle a_n|\psi\rangle.}\tag{12}
$$

The generalised statistical interpretation, also called the Born rule, states that the probability of obtaining the eigenvalue $a_n$ in a measurement of $A$ is

$$
\boxed{P(a_n)=|c_n|^2=|\langle a_n|\psi\rangle|^2.}\tag{13}
$$

If the state is already an eigenstate $|a_n\rangle$, the probability of obtaining $a_n$ is one. If the state is a superposition of eigenstates, different eigenvalues may be obtained with different probabilities.

Since the state is normalised,

$$
\sum_n P(a_n)=\sum_n |c_n|^2=1.
$$

The eigenvalues have the units of the observable. The probability associated with each discrete eigenvalue is dimensionless.

For a degenerate eigenvalue, there may be several orthonormal eigenvectors having the same eigenvalue. The probability of obtaining that value is the sum of the squared moduli of the corresponding expansion coefficients.

### Continuous spectrum

If an observable has a continuous nondegenerate spectrum, $|c(a)|^2$ is the probability density in the variable $a$. The probability that a measurement gives a value between $a_1$ and $a_2$ is

$$
\boxed{P(a_1\leq A\leq a_2)=\int_{a_1}^{a_2}|c(a)|^2\,da.}\tag{14}
$$

In the case of position, $c(x)=\psi(x)$, so this becomes the familiar probability formula

$$
P(x_1\leq x\leq x_2)=\int_{x_1}^{x_2}|\psi(x)|^2\,dx.
$$

For momentum, the corresponding expansion coefficients constitute the momentum-space wavefunction $\widetilde\psi(p)$. Its squared modulus gives the probability density of momentum. Using the delta-normalised free-particle momentum eigenfunction $e^{ipx/\hbar}/\sqrt{2\pi\hbar}$, this representation is

$$
\boxed{\widetilde\psi(p)=\frac1{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty}e^{-ipx/\hbar}\psi(x)\,dx.}\tag{15}
$$

This is the Fourier transform relating the position and momentum representations. It is stated here as the continuous-basis counterpart of the expansion coefficients $c_n=\langle a_n|\psi\rangle$.

### Expectation value of an observable

Consider a large number of identically prepared systems in state $|\psi\rangle$. A measurement of $A$ is performed once on each system. The average of the measured values is called the expectation value of $A$.

For the discrete spectrum above, the value $a_n$ occurs with probability $|c_n|^2$. Thus

$$
\langle A\rangle=\sum_n a_n|c_n|^2.\tag{16}
$$

We shall express this result in terms of the state and the operator. Start with

$$
\langle\psi|\hat A|\psi\rangle=\sum_{m,n}c_m^*c_n\langle a_m|\hat A|a_n\rangle.
$$

Using the eigenvalue equation,

$$
\langle\psi|\hat A|\psi\rangle=\sum_{m,n}c_m^*c_n a_n\langle a_m|a_n\rangle.
$$

By orthonormality, $\langle a_m|a_n\rangle=\delta_{mn}$. Therefore only the terms with $m=n$ remain:

$$
\langle\psi|\hat A|\psi\rangle=\sum_n a_n|c_n|^2.
$$

Comparing with equation (16),

$$
\boxed{\langle A\rangle=\langle\psi|\hat A|\psi\rangle.}\tag{17}
$$

For a normalised wavefunction in the position representation,

$$
\boxed{\langle A\rangle=\int\psi^*(x)\hat A\psi(x)\,dx.}\tag{18}
$$

In particular,

$$
\langle x\rangle=\int x|\psi|^2dx,\qquad \langle p\rangle=\int\psi^*\left(-i\hbar\frac{d}{dx}\right)\psi\,dx.
$$

The expectation value of a Hermitian observable is real. This follows from the Hermitian condition, which gives

$$
\langle\psi|\hat A\psi\rangle=\langle\hat A\psi|\psi\rangle=\langle\psi|\hat A\psi\rangle^*.
$$

An expectation value is an average over measurements on identically prepared systems. It need not itself be a possible outcome of an individual measurement.

### Variance and uncertainty

The spread of the possible values of an observable $A$ about its mean is described by the variance:

$$
(\Delta A)^2=\sum_n (a_n-\langle A\rangle)^2|c_n|^2.
$$

The positive square root $\Delta A$ is the standard deviation, also called the uncertainty of $A$ in the given state.

In operator notation,

$$
(\Delta A)^2=\langle(\hat A-\langle A\rangle\hat I)^2\rangle.
$$

Expanding the square and using $\langle\hat I\rangle=1$,

$$
\begin{aligned}
(\Delta A)^2&=\langle A^2\rangle-2\langle A\rangle\langle A\rangle+\langle A\rangle^2\\
&=\langle A^2\rangle-\langle A\rangle^2.
\end{aligned}
$$

Hence,

$$
\boxed{\Delta A=\sqrt{\langle A^2\rangle-\langle A\rangle^2}.}\tag{19}
$$

The uncertainty has the same units as $A$. It describes the intrinsic statistical spread of measurement outcomes for the state, not simply a defect in the measuring instrument. For an eigenstate of $\hat A$, every ideal measurement of $A$ gives the same eigenvalue. Therefore $\Delta A=0$.

### Worked example: Energy measurement

A particle in an infinite square well is in the normalised state

$$
|\psi\rangle=\frac{\sqrt3}{2}|1\rangle+\frac{i}{2}|2\rangle,
$$

where $|1\rangle$ and $|2\rangle$ are the first two normalised energy eigenstates. Their energies are $E_1=E_0$ and $E_2=4E_0$, with $E_0=\pi^2\hbar^2/(2mL^2)$.

The possible measurement results are $E_0$ and $4E_0$. The probabilities are

$$
P(E_0)=\left|\frac{\sqrt3}{2}\right|^2=\frac34,\qquad P(4E_0)=\left|\frac i2\right|^2=\frac14.
$$

The expectation value of energy is

$$
\langle H\rangle=\frac34 E_0+\frac14(4E_0)=\frac74E_0.
$$

To calculate the uncertainty,

$$
\langle H^2\rangle=\frac34 E_0^2+\frac14(16E_0^2)=\frac{19}{4}E_0^2.
$$

Thus

$$
\begin{aligned}
(\Delta H)^2&=\frac{19}{4}E_0^2-\frac{49}{16}E_0^2\\
&=\frac{27}{16}E_0^2.
\end{aligned}
$$

Therefore,

$$
\boxed{\langle H\rangle=\frac74E_0,\qquad \Delta H=\frac{3\sqrt3}{4}E_0.}
$$

The average energy $7E_0/4$ is not one of the possible results of a single energy measurement.

## 4.4 Generalised statistical interpretation — measurement

### State after measurement

The Born rule gives the probabilities of the results of a measurement. The measurement postulate also specifies the state immediately after an ideal projective measurement.

Suppose a normalised state is initially

$$
|\psi\rangle=\sum_n c_n|a_n\rangle.
$$

If an ideal measurement of $A$ gives a nondegenerate eigenvalue $a_k$, the state immediately after the measurement is the corresponding eigenstate $|a_k\rangle$, apart from an overall phase.

This change is often called the reduction or collapse of the state.

<figure>
<svg viewBox="0 0 520 232" width="520" style="max-width:100%;height:auto" role="img" aria-label="Two possible outcomes of a projective measurement and the corresponding final states" fill="none" stroke="currentColor" stroke-width="1.6" font-family="DejaVu Sans, sans-serif" font-size="14"><rect x="80" y="12" width="360" height="54" rx="6"/><text x="260" y="34" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">Initial state</text><text x="260" y="53" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">|ψ⟩ = c₁|a₁⟩ + c₂|a₂⟩</text><line x1="190" y1="66" x2="130" y2="128" /><polygon points="130,128 132.13,120.29 137.64,125.62" fill="currentColor" stroke="none"/><line x1="330" y1="66" x2="390" y2="128" /><polygon points="390,128 382.36,125.62 387.87,120.29" fill="currentColor" stroke="none"/><text x="122" y="95" text-anchor="middle" fill="currentColor" stroke="none" font-size="13">P = |c₁|²</text><text x="399" y="95" text-anchor="middle" fill="currentColor" stroke="none" font-size="13">P = |c₂|²</text><rect x="25" y="130" width="210" height="62" rx="6"/><rect x="285" y="130" width="210" height="62" rx="6"/><text x="130" y="154" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">Outcome a₁</text><text x="130" y="177" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">State |a₁⟩</text><text x="390" y="154" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">Outcome a₂</text><text x="390" y="177" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">State |a₂⟩</text><text x="260" y="218" text-anchor="middle" fill="currentColor" stroke="none" font-size="13">One outcome per measurement</text></svg>
<figcaption>Fig. 1. Ideal measurement of an observable with two nondegenerate eigenvalues. Each outcome has its own probability and corresponding state after the measurement.</figcaption>
</figure>

If the same observable is measured again immediately, before any other interaction or time evolution changes the state, the result will be $a_k$ with probability one. Thus an ideal projective measurement prepares a state having a definite measured value.

For a degenerate eigenvalue, the ideal projection is onto the entire eigenspace associated with that eigenvalue. If $\hat P_a$ is the projector onto that eigenspace, then

$$
\boxed{P(a)=\langle\psi|\hat P_a|\psi\rangle.}\tag{20}
$$

When the outcome $a$ is obtained and its probability is nonzero, the normalised state after the ideal measurement is

$$
\boxed{|\psi'\rangle=\frac{\hat P_a|\psi\rangle}{\sqrt{P(a)}}.}\tag{21}
$$

This form includes the nondegenerate result as a special case. For a continuous observable, real measurements select a small range of values, and the projection is onto the corresponding range of states. Exact position or momentum eigenkets on the whole line are idealisations rather than normalisable states.

### Worked example: Successive measurements

Consider a two-state system with orthonormal basis $|1\rangle=(1,0)^T$ and $|2\rangle=(0,1)^T$. The system is initially in the state

$$
|\psi\rangle=\frac1{\sqrt2}(|1\rangle+|2\rangle).
$$

Let two observables be represented by

$$
A=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad B=\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$

The eigenstates of $A$ are $|1\rangle$ and $|2\rangle$, with eigenvalues $+1$ and $-1$. The initial state has probability $1/2$ for each outcome of a measurement of $A$.

Suppose the result is $+1$. Immediately after the measurement, the state becomes $|1\rangle$. Another immediate measurement of $A$ gives $+1$ with certainty.

Now consider a measurement of $B$ instead. The normalised eigenvectors of $B$ are

$$
|b_+\rangle=\frac{|1\rangle+|2\rangle}{\sqrt2},\qquad |b_-\rangle=\frac{|1\rangle-|2\rangle}{\sqrt2},
$$

with eigenvalues $+1$ and $-1$. The new state $|1\rangle$ can be expressed as

$$
|1\rangle=\frac{|b_+\rangle+|b_-\rangle}{\sqrt2}.
$$

Therefore, a measurement of $B$ after obtaining $+1$ for $A$ gives either eigenvalue of $B$ with probability $1/2$.

Notice that before the measurement of $A$, the initial state was $|b_+\rangle$, for which $B$ had the definite value $+1$. The measurement of $A$ has changed the probabilities of subsequent measurements of $B$.

### Compatible observables

Two observables are called compatible if they can be assigned simultaneous definite values by preparing common eigenstates. For finite-dimensional Hermitian operators, commuting operators possess a common orthonormal eigenbasis. The corresponding statement in infinite-dimensional spaces requires the appropriate simultaneous spectral decomposition.

If

$$
\boxed{[\hat A,\hat B]=0,}\tag{22}
$$

the two observables can be simultaneously diagonalised in the usual discrete cases. In the absence of degeneracy this follows simply because, if $\hat A|a\rangle=a|a\rangle$,

$$
\hat A(\hat B|a\rangle)=\hat B\hat A|a\rangle=a\hat B|a\rangle.
$$

Thus $\hat B|a\rangle$ lies in the eigenspace of $\hat A$ with eigenvalue $a$. If that eigenspace is one-dimensional, $\hat B|a\rangle$ must be proportional to $|a\rangle$, so $|a\rangle$ is also an eigenvector of $\hat B$. In a degenerate eigenspace, a suitable basis of eigenvectors of $\hat B$ can be chosen within that space.

If two operators do not commute, they do not in general possess a complete common eigenbasis. Their measurement results can exhibit an intrinsic uncertainty relation. Position and momentum provide the most important example, since $[\hat x,\hat p]=i\hbar\hat I$. They cannot possess a normalisable simultaneous eigenstate with definite values of both quantities.

The general relation between the uncertainties of two observables is obtained in the next section.

## 4.5 Generalised uncertainty principle

The position–momentum uncertainty relation states that $\Delta x\Delta p\geq\hbar/2$. This is a special case of a more general relation between the uncertainties of any two observables.

### Statement

For two Hermitian observables $A$ and $B$ in a normalised state $|\psi\rangle$, the product of their standard deviations satisfies

$$
\boxed{\Delta A\,\Delta B\geq\frac12\left|\langle[\hat A,\hat B]\rangle\right|.}\tag{23}
$$

This is the generalised uncertainty principle (Robertson uncertainty relation). Here $\langle[\hat A,\hat B]\rangle=\langle\psi|[\hat A,\hat B]|\psi\rangle$ denotes the expectation value of the commutator in the given state. The state is assumed to be in the required domains so that the variances and expressions used below exist.

### Proof

Define two new operators by subtracting the expectation values from the corresponding operators:

$$
\hat A'=\hat A-\langle A\rangle\hat I,\qquad \hat B'=\hat B-\langle B\rangle\hat I.
$$

Since $\hat A$ and $\hat B$ are Hermitian and their expectation values are real, $\hat A'$ and $\hat B'$ are also Hermitian.

Define the vectors

$$
|f\rangle=\hat A'|\psi\rangle,\qquad |g\rangle=\hat B'|\psi\rangle.
$$

The squared norm of $|f\rangle$ is

$$
\begin{aligned}
\langle f|f\rangle&=\langle\psi|(\hat A')^\dagger\hat A'|\psi\rangle\\
&=\langle\psi|(\hat A')^2|\psi\rangle\\
&=(\Delta A)^2.
\end{aligned}
$$

Similarly,

$$
\langle g|g\rangle=(\Delta B)^2.
$$

Recall the Cauchy–Schwarz inequality:

$$
\langle f|f\rangle\langle g|g\rangle\geq |\langle f|g\rangle|^2.
$$

Substitution gives

$$
(\Delta A)^2(\Delta B)^2\geq |\langle f|g\rangle|^2.\tag{24}
$$

Let $z=\langle f|g\rangle$. For any complex number $z$,

$$
|z|^2=(\operatorname{Re}z)^2+(\operatorname{Im}z)^2\geq (\operatorname{Im}z)^2.
$$

Since $z-z^*=2i\operatorname{Im}z$,

$$
|z|^2\geq\frac14|z-z^*|^2.
$$

Applying this result to equation (24),

$$
(\Delta A)^2(\Delta B)^2\geq\frac14|\langle f|g\rangle-\langle g|f\rangle|^2.\tag{25}
$$

Using the definitions of $|f\rangle$ and $|g\rangle$ and the Hermitian property,

$$
\langle f|g\rangle=\langle\psi|\hat A'\hat B'|\psi\rangle,
$$

and

$$
\langle g|f\rangle=\langle\psi|\hat B'\hat A'|\psi\rangle.
$$

Subtracting,

$$
\langle f|g\rangle-\langle g|f\rangle=\langle\psi|[\hat A',\hat B']|\psi\rangle.
$$

Constant multiples of the identity operator commute with all operators. Therefore,

$$
[\hat A',\hat B']=[\hat A,\hat B].
$$

Substituting into equation (25),

$$
(\Delta A)^2(\Delta B)^2\geq\frac14\left|\langle\psi|[\hat A,\hat B]|\psi\rangle\right|^2.
$$

Taking the nonnegative square root on both sides,

$$
\boxed{\Delta A\,\Delta B\geq\frac12\left|\langle[\hat A,\hat B]\rangle\right|.}\tag{26}
$$

This proves the generalised uncertainty principle.

### Physical significance

If the two observables commute, the right-hand side is zero. There is then no nonzero lower bound from this inequality. This does not mean that their uncertainties are zero in every state.

If the expectation value of the commutator is nonzero, the uncertainties cannot both be arbitrarily small. The product has the lower bound given by equation (26). Even when two operators do not commute, the expectation value of their commutator may be zero in a particular state, in which case the inequality alone gives no nonzero bound for that state.

### Position–momentum uncertainty principle

Take $\hat A=\hat x$ and $\hat B=\hat p$. From equation (2),

$$
[\hat x,\hat p]=i\hbar\hat I.
$$

Its expectation value in a normalised state is

$$
\langle[\hat x,\hat p]\rangle=i\hbar\langle\psi|\psi\rangle=i\hbar.
$$

Since $|i\hbar|=\hbar$, the generalised uncertainty principle gives

$$
\boxed{\Delta x\,\Delta p\geq\frac{\hbar}{2}.}\tag{27}
$$

This is Heisenberg's position–momentum uncertainty relation. It shows that a particle cannot have both precisely defined position and precisely defined momentum in the same normalisable quantum state.

The dimensions of the product $\Delta x\Delta p$ are those of action, $\text{kg m}^2\text{s}^{-1}=\text{J s}$, which agree with the dimensions of $\hbar$.

### Worked example

An electron has position uncertainty $\Delta x=0.10\ \text{nm}$. Calculate the minimum possible momentum uncertainty and the corresponding minimum uncertainty in its nonrelativistic velocity.

Convert the position uncertainty to metres:

$$
\Delta x=0.10\times10^{-9}=10^{-10}\ \text{m}.
$$

Using $\hbar=1.055\times10^{-34}\ \text{J s}$,

$$
(\Delta p)_{\min}=\frac{\hbar}{2\Delta x}=\frac{1.055\times10^{-34}}{2\times10^{-10}}.
$$

Therefore,

$$
\boxed{(\Delta p)_{\min}=5.28\times10^{-25}\ \text{kg m s}^{-1}.}
$$

For an electron of mass $m_e=9.11\times10^{-31}\ \text{kg}$, using $p=m_ev$,

$$
(\Delta v)_{\min}=\frac{(\Delta p)_{\min}}{m_e}=\frac{5.28\times10^{-25}}{9.11\times10^{-31}}.
$$

Hence

$$
\boxed{(\Delta v)_{\min}\simeq5.79\times10^5\ \text{m s}^{-1}.}
$$

## 4.6 Minimum uncertainty wave packet

A wave packet is a superposition of waves with different wave numbers. It describes a particle that is localised within a region of space, unlike a single plane wave extending throughout space.

A minimum uncertainty wave packet is a normalised state for which the position–momentum uncertainty product attains its lower limit:

$$
\boxed{\Delta x\,\Delta p=\frac{\hbar}{2}.}\tag{28}
$$

A Gaussian wave packet is the standard example of such a state.

### Form of a minimum uncertainty wave packet

In the proof of the generalised uncertainty principle, equality in the Cauchy–Schwarz inequality requires the vectors $|f\rangle$ and $|g\rangle$ to be linearly dependent. Equality in $|z|^2\geq(\operatorname{Im}z)^2$ also requires the real part of their inner product to be zero.

For position and momentum, these conditions can be satisfied by choosing

$$
(\hat p-p_0)\psi=i\lambda(\hat x-x_0)\psi,\qquad \lambda>0,\tag{29}
$$

where $x_0=\langle x\rangle$, $p_0=\langle p\rangle$ and $\lambda$ is a real constant with units of momentum per length. The positive sign of $\lambda$ ensures that the solution decreases at large distances. The constant $i\lambda$ is purely imaginary, as required by the equality condition.

Substituting the position and momentum operators,

$$
-i\hbar\frac{d\psi}{dx}-p_0\psi=i\lambda(x-x_0)\psi.
$$

Rearranging and dividing by $-i\hbar$,

$$
\frac{d\psi}{dx}=\left[\frac{ip_0}{\hbar}-\frac{\lambda}{\hbar}(x-x_0)\right]\psi.
$$

Separating the variables,

$$
\frac{d\psi}{\psi}=\left[\frac{ip_0}{\hbar}-\frac{\lambda}{\hbar}(x-x_0)\right]dx.
$$

Integrating,

$$
\ln\psi=\frac{ip_0x}{\hbar}-\frac{\lambda}{2\hbar}(x-x_0)^2+\text{constant}.
$$

Hence,

$$
\psi(x)=N\exp\left[-\frac{\lambda(x-x_0)^2}{2\hbar}+\frac{ip_0x}{\hbar}\right],
$$

where $N$ is a normalisation constant. Introduce the positive width parameter $s$ by setting $\lambda=\hbar/(2s^2)$. Choosing the overall phase so that $N$ is real and positive, the normalised Gaussian packet is

$$
\boxed{\psi(x)=\frac1{(2\pi s^2)^{1/4}}\exp\left[-\frac{(x-x_0)^2}{4s^2}+\frac{ip_0x}{\hbar}\right].}\tag{30}
$$

The probability density is

$$
\boxed{|\psi(x)|^2=\frac1{\sqrt{2\pi}s}\exp\left[-\frac{(x-x_0)^2}{2s^2}\right].}\tag{31}
$$

This is a Gaussian distribution centred at $x_0$, with standard deviation $s$. Its integral over the whole real line is one, by the standard Gaussian integral. The width parameter $s$ has units of length. The phase factor $e^{ip_0x/\hbar}$ determines the mean momentum and does not change the position probability density.

### Verification of minimum uncertainty

The standard Gaussian distribution in equation (31) has mean $x_0$ and variance $s^2$. Thus

$$
\langle x\rangle=x_0,\qquad (\Delta x)^2=s^2.
$$

Therefore,

$$
\boxed{\Delta x=s.}\tag{32}
$$

Differentiating equation (30),

$$
\frac{d\psi}{dx}=\left[-\frac{x-x_0}{2s^2}+\frac{ip_0}{\hbar}\right]\psi.
$$

Multiplying by $-i\hbar$,

$$
\hat p\psi=\left[p_0+\frac{i\hbar}{2s^2}(x-x_0)\right]\psi.
$$

Taking the expectation value, the term proportional to $(x-x_0)$ integrates to zero because the Gaussian probability density is symmetric about $x_0$. Hence $\langle p\rangle=p_0$.

The variance of momentum is the squared norm of $(\hat p-p_0)\psi$:

$$
(\Delta p)^2=\int_{-\infty}^{\infty}|(\hat p-p_0)\psi|^2\,dx.
$$

Substituting,

$$
(\Delta p)^2=\frac{\hbar^2}{4s^4}\int_{-\infty}^{\infty}(x-x_0)^2|\psi(x)|^2\,dx.
$$

The integral is the variance of position, $s^2$. Therefore,

$$
(\Delta p)^2=\frac{\hbar^2}{4s^4}s^2=\frac{\hbar^2}{4s^2}.
$$

Taking the positive square root,

$$
\boxed{\Delta p=\frac{\hbar}{2s}.}\tag{33}
$$

Multiplying the two uncertainties,

$$
\Delta x\Delta p=s\frac{\hbar}{2s}.
$$

Hence,

$$
\boxed{\Delta x\Delta p=\frac{\hbar}{2}.}\tag{34}
$$

Thus the Gaussian packet in equation (30) is a minimum uncertainty wave packet at the instant described by that wavefunction. A freely evolving packet can spread and need not continue to attain this particular uncertainty bound at later times.

<figure>
<svg viewBox="0 0 560 280" width="560" style="max-width:100%;height:auto" role="img" aria-label="Normalised Gaussian position and momentum densities for two minimum uncertainty wave packets" fill="none" stroke="currentColor" stroke-width="1.6" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="35" y1="195" x2="253" y2="195" /><polygon points="253,195 245.98,198.84 245.98,191.16" fill="currentColor" stroke="none"/><line x1="140" y1="195" x2="140" y2="43" /><polygon points="140,43 143.84,50.02 136.16,50.02" fill="currentColor" stroke="none"/><text x="140" y="26" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">Position density</text><text x="147" y="43" text-anchor="start" fill="currentColor" stroke="none" font-size="11">Scaled density</text><text x="140" y="231" text-anchor="middle" fill="currentColor" stroke="none" font-size="13">(x-x₀)/s₀</text><text x="140" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="12">0</text><line x1="44" y1="192" x2="44" y2="198" /><text x="44" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">-4</text><line x1="92" y1="192" x2="92" y2="198" /><text x="92" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">-2</text><line x1="188" y1="192" x2="188" y2="198" /><text x="188" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">2</text><line x1="236" y1="192" x2="236" y2="198" /><text x="236" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">4</text><polyline points="36.80,194.99 38.09,194.99 39.38,194.99 40.67,194.99 41.96,194.98 43.25,194.98 44.54,194.98 45.83,194.97 47.12,194.96 48.41,194.96 49.70,194.95 50.99,194.93 52.28,194.92 53.57,194.90 54.86,194.88 56.15,194.86 57.44,194.83 58.73,194.79 60.02,194.75 61.31,194.70 62.60,194.65 63.89,194.58 65.18,194.50 66.47,194.42 67.76,194.31 69.05,194.19 70.34,194.05 71.63,193.90 72.92,193.72 74.21,193.51 75.50,193.28 76.79,193.01 78.08,192.71 79.37,192.37 80.66,192.00 81.95,191.58 83.24,191.11 84.53,190.58 85.82,190.01 87.11,189.37 88.40,188.67 89.69,187.91 90.98,187.07 92.27,186.17 93.56,185.18 94.85,184.12 96.14,182.98 97.43,181.76 98.72,180.46 100.01,179.07 101.30,177.61 102.59,176.06 103.88,174.43 105.17,172.73 106.46,170.96 107.75,169.12 109.04,167.22 110.33,165.27 111.62,163.28 112.91,161.24 114.20,159.18 115.49,157.11 116.78,155.03 118.07,152.95 119.36,150.90 120.65,148.88 121.94,146.91 123.23,145.00 124.52,143.16 125.81,141.41 127.10,139.75 128.39,138.22 129.68,136.81 130.97,135.53 132.26,134.40 133.55,133.43 134.84,132.63 136.13,131.99 137.42,131.54 138.71,131.26 140.00,131.17 141.29,131.26 142.58,131.54 143.87,131.99 145.16,132.63 146.45,133.43 147.74,134.40 149.03,135.53 150.32,136.81 151.61,138.22 152.90,139.75 154.19,141.41 155.48,143.16 156.77,145.00 158.06,146.91 159.35,148.88 160.64,150.90 161.93,152.95 163.22,155.03 164.51,157.11 165.80,159.18 167.09,161.24 168.38,163.28 169.67,165.27 170.96,167.22 172.25,169.12 173.54,170.96 174.83,172.73 176.12,174.43 177.41,176.06 178.70,177.61 179.99,179.07 181.28,180.46 182.57,181.76 183.86,182.98 185.15,184.12 186.44,185.18 187.73,186.17 189.02,187.07 190.31,187.91 191.60,188.67 192.89,189.37 194.18,190.01 195.47,190.58 196.76,191.11 198.05,191.58 199.34,192.00 200.63,192.37 201.92,192.71 203.21,193.01 204.50,193.28 205.79,193.51 207.08,193.72 208.37,193.90 209.66,194.05 210.95,194.19 212.24,194.31 213.53,194.42 214.82,194.50 216.11,194.58 217.40,194.65 218.69,194.70 219.98,194.75 221.27,194.79 222.56,194.83 223.85,194.86 225.14,194.88 226.43,194.90 227.72,194.92 229.01,194.93 230.30,194.95 231.59,194.96 232.88,194.96 234.17,194.97 235.46,194.98 236.75,194.98 238.04,194.98 239.33,194.99 240.62,194.99 241.91,194.99 243.20,194.99" stroke-width="2.2"/><polyline points="36.80,191.84 38.09,191.65 39.38,191.45 40.67,191.25 41.96,191.04 43.25,190.81 44.54,190.58 45.83,190.34 47.12,190.09 48.41,189.83 49.70,189.56 50.99,189.28 52.28,188.99 53.57,188.69 54.86,188.38 56.15,188.06 57.44,187.73 58.73,187.39 60.02,187.04 61.31,186.67 62.60,186.30 63.89,185.92 65.18,185.53 66.47,185.13 67.76,184.72 69.05,184.30 70.34,183.87 71.63,183.43 72.92,182.98 74.21,182.52 75.50,182.06 76.79,181.59 78.08,181.11 79.37,180.63 80.66,180.14 81.95,179.64 83.24,179.14 84.53,178.63 85.82,178.12 87.11,177.61 88.40,177.09 89.69,176.57 90.98,176.05 92.27,175.53 93.56,175.01 94.85,174.49 96.14,173.98 97.43,173.46 98.72,172.95 100.01,172.44 101.30,171.94 102.59,171.44 103.88,170.95 105.17,170.47 106.46,170.00 107.75,169.53 109.04,169.08 110.33,168.63 111.62,168.20 112.91,167.78 114.20,167.38 115.49,166.99 116.78,166.61 118.07,166.25 119.36,165.90 120.65,165.58 121.94,165.27 123.23,164.97 124.52,164.70 125.81,164.45 127.10,164.22 128.39,164.00 129.68,163.81 130.97,163.64 132.26,163.50 133.55,163.37 134.84,163.27 136.13,163.19 137.42,163.13 138.71,163.10 140.00,163.08 141.29,163.10 142.58,163.13 143.87,163.19 145.16,163.27 146.45,163.37 147.74,163.50 149.03,163.64 150.32,163.81 151.61,164.00 152.90,164.22 154.19,164.45 155.48,164.70 156.77,164.97 158.06,165.27 159.35,165.58 160.64,165.90 161.93,166.25 163.22,166.61 164.51,166.99 165.80,167.38 167.09,167.78 168.38,168.20 169.67,168.63 170.96,169.08 172.25,169.53 173.54,170.00 174.83,170.47 176.12,170.95 177.41,171.44 178.70,171.94 179.99,172.44 181.28,172.95 182.57,173.46 183.86,173.98 185.15,174.49 186.44,175.01 187.73,175.53 189.02,176.05 190.31,176.57 191.60,177.09 192.89,177.61 194.18,178.12 195.47,178.63 196.76,179.14 198.05,179.64 199.34,180.14 200.63,180.63 201.92,181.11 203.21,181.59 204.50,182.06 205.79,182.52 207.08,182.98 208.37,183.43 209.66,183.87 210.95,184.30 212.24,184.72 213.53,185.13 214.82,185.53 216.11,185.92 217.40,186.30 218.69,186.67 219.98,187.04 221.27,187.39 222.56,187.73 223.85,188.06 225.14,188.38 226.43,188.69 227.72,188.99 229.01,189.28 230.30,189.56 231.59,189.83 232.88,190.09 234.17,190.34 235.46,190.58 236.75,190.81 238.04,191.04 239.33,191.25 240.62,191.45 241.91,191.65 243.20,191.84" stroke-width="2.2" stroke-dasharray="6 4"/><line x1="311" y1="195" x2="529" y2="195" /><polygon points="529,195 521.98,198.84 521.98,191.16" fill="currentColor" stroke="none"/><line x1="416" y1="195" x2="416" y2="43" /><polygon points="416,43 419.84,50.02 412.16,50.02" fill="currentColor" stroke="none"/><text x="416" y="26" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">Momentum density</text><text x="423" y="43" text-anchor="start" fill="currentColor" stroke="none" font-size="11">Scaled density</text><text x="416" y="231" text-anchor="middle" fill="currentColor" stroke="none" font-size="13">(p-p₀)/(ℏ/2s₀)</text><text x="416" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="12">0</text><line x1="320" y1="192" x2="320" y2="198" /><text x="320" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">-4</text><line x1="368" y1="192" x2="368" y2="198" /><text x="368" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">-2</text><line x1="464" y1="192" x2="464" y2="198" /><text x="464" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">2</text><line x1="512" y1="192" x2="512" y2="198" /><text x="512" y="212" text-anchor="middle" fill="currentColor" stroke="none" font-size="11">4</text><polyline points="312.80,194.99 314.09,194.99 315.38,194.99 316.67,194.99 317.96,194.98 319.25,194.98 320.54,194.98 321.83,194.97 323.12,194.96 324.41,194.96 325.70,194.95 326.99,194.93 328.28,194.92 329.57,194.90 330.86,194.88 332.15,194.86 333.44,194.83 334.73,194.79 336.02,194.75 337.31,194.70 338.60,194.65 339.89,194.58 341.18,194.50 342.47,194.42 343.76,194.31 345.05,194.19 346.34,194.05 347.63,193.90 348.92,193.72 350.21,193.51 351.50,193.28 352.79,193.01 354.08,192.71 355.37,192.37 356.66,192.00 357.95,191.58 359.24,191.11 360.53,190.58 361.82,190.01 363.11,189.37 364.40,188.67 365.69,187.91 366.98,187.07 368.27,186.17 369.56,185.18 370.85,184.12 372.14,182.98 373.43,181.76 374.72,180.46 376.01,179.07 377.30,177.61 378.59,176.06 379.88,174.43 381.17,172.73 382.46,170.96 383.75,169.12 385.04,167.22 386.33,165.27 387.62,163.28 388.91,161.24 390.20,159.18 391.49,157.11 392.78,155.03 394.07,152.95 395.36,150.90 396.65,148.88 397.94,146.91 399.23,145.00 400.52,143.16 401.81,141.41 403.10,139.75 404.39,138.22 405.68,136.81 406.97,135.53 408.26,134.40 409.55,133.43 410.84,132.63 412.13,131.99 413.42,131.54 414.71,131.26 416.00,131.17 417.29,131.26 418.58,131.54 419.87,131.99 421.16,132.63 422.45,133.43 423.74,134.40 425.03,135.53 426.32,136.81 427.61,138.22 428.90,139.75 430.19,141.41 431.48,143.16 432.77,145.00 434.06,146.91 435.35,148.88 436.64,150.90 437.93,152.95 439.22,155.03 440.51,157.11 441.80,159.18 443.09,161.24 444.38,163.28 445.67,165.27 446.96,167.22 448.25,169.12 449.54,170.96 450.83,172.73 452.12,174.43 453.41,176.06 454.70,177.61 455.99,179.07 457.28,180.46 458.57,181.76 459.86,182.98 461.15,184.12 462.44,185.18 463.73,186.17 465.02,187.07 466.31,187.91 467.60,188.67 468.89,189.37 470.18,190.01 471.47,190.58 472.76,191.11 474.05,191.58 475.34,192.00 476.63,192.37 477.92,192.71 479.21,193.01 480.50,193.28 481.79,193.51 483.08,193.72 484.37,193.90 485.66,194.05 486.95,194.19 488.24,194.31 489.53,194.42 490.82,194.50 492.11,194.58 493.40,194.65 494.69,194.70 495.98,194.75 497.27,194.79 498.56,194.83 499.85,194.86 501.14,194.88 502.43,194.90 503.72,194.92 505.01,194.93 506.30,194.95 507.59,194.96 508.88,194.96 510.17,194.97 511.46,194.98 512.75,194.98 514.04,194.98 515.33,194.99 516.62,194.99 517.91,194.99 519.20,194.99" stroke-width="2.2"/><polyline points="312.80,195.00 314.09,195.00 315.38,195.00 316.67,195.00 317.96,195.00 319.25,195.00 320.54,195.00 321.83,195.00 323.12,195.00 324.41,195.00 325.70,195.00 326.99,195.00 328.28,195.00 329.57,195.00 330.86,195.00 332.15,195.00 333.44,195.00 334.73,195.00 336.02,195.00 337.31,195.00 338.60,195.00 339.89,195.00 341.18,195.00 342.47,195.00 343.76,195.00 345.05,195.00 346.34,195.00 347.63,195.00 348.92,195.00 350.21,195.00 351.50,195.00 352.79,195.00 354.08,195.00 355.37,195.00 356.66,195.00 357.95,195.00 359.24,195.00 360.53,195.00 361.82,195.00 363.11,194.99 364.40,194.99 365.69,194.98 366.98,194.97 368.27,194.95 369.56,194.93 370.85,194.89 372.14,194.84 373.43,194.76 374.72,194.66 376.01,194.51 377.30,194.30 378.59,194.01 379.88,193.62 381.17,193.11 382.46,192.43 383.75,191.55 385.04,190.42 386.33,188.99 387.62,187.21 388.91,185.01 390.20,182.34 391.49,179.15 392.78,175.37 394.07,170.97 395.36,165.92 396.65,160.21 397.94,153.86 399.23,146.92 400.52,139.45 401.81,131.55 403.10,123.37 404.39,115.05 405.68,106.80 406.97,98.82 408.26,91.31 409.55,84.51 410.84,78.61 412.13,73.81 413.42,70.26 414.71,68.07 416.00,67.34 417.29,68.07 418.58,70.26 419.87,73.81 421.16,78.61 422.45,84.51 423.74,91.31 425.03,98.82 426.32,106.80 427.61,115.05 428.90,123.37 430.19,131.55 431.48,139.45 432.77,146.92 434.06,153.86 435.35,160.21 436.64,165.92 437.93,170.97 439.22,175.37 440.51,179.15 441.80,182.34 443.09,185.01 444.38,187.21 445.67,188.99 446.96,190.42 448.25,191.55 449.54,192.43 450.83,193.11 452.12,193.62 453.41,194.01 454.70,194.30 455.99,194.51 457.28,194.66 458.57,194.76 459.86,194.84 461.15,194.89 462.44,194.93 463.73,194.95 465.02,194.97 466.31,194.98 467.60,194.99 468.89,194.99 470.18,195.00 471.47,195.00 472.76,195.00 474.05,195.00 475.34,195.00 476.63,195.00 477.92,195.00 479.21,195.00 480.50,195.00 481.79,195.00 483.08,195.00 484.37,195.00 485.66,195.00 486.95,195.00 488.24,195.00 489.53,195.00 490.82,195.00 492.11,195.00 493.40,195.00 494.69,195.00 495.98,195.00 497.27,195.00 498.56,195.00 499.85,195.00 501.14,195.00 502.43,195.00 503.72,195.00 505.01,195.00 506.30,195.00 507.59,195.00 508.88,195.00 510.17,195.00 511.46,195.00 512.75,195.00 514.04,195.00 515.33,195.00 516.62,195.00 517.91,195.00 519.20,195.00" stroke-width="2.2" stroke-dasharray="6 4"/><line x1="45" y1="261" x2="91" y2="261" stroke-width="2.2"/><text x="100" y="266" text-anchor="start" fill="currentColor" stroke="none" font-size="13">Packet A: Δx = s₀</text><line x1="305" y1="261" x2="351" y2="261" stroke-width="2.2" stroke-dasharray="6 4"/><text x="360" y="266" text-anchor="start" fill="currentColor" stroke="none" font-size="13">Packet B: Δx = 2s₀</text></svg>
<figcaption>Fig. 2. Position and momentum probability densities of two minimum uncertainty Gaussian packets. The axes use common dimensionless units within each panel, with s₀ a reference length. The dashed curves represent a packet twice as wide in position and half as wide in momentum as the solid curves. Both have Δx Δp = ℏ/2.</figcaption>
</figure>

The figure illustrates the reciprocal relation between the widths of the position and momentum distributions. A Gaussian packet narrow in position has a broad momentum distribution, while a broad packet in position has a narrow momentum distribution. Both packets shown have the minimum uncertainty product. The momentum-space probability density of the packet in equation (30) is also Gaussian, centred at $p_0$, with standard deviation $\hbar/(2s)$.

### Worked example

A particle is described by a minimum uncertainty Gaussian packet with position uncertainty $2\ \text{nm}$. Find its momentum uncertainty. If the position width is doubled while retaining the minimum uncertainty form, find the new momentum uncertainty.

Initially,

$$
s=2\times10^{-9}\ \text{m}.
$$

Since the packet is a minimum uncertainty packet,

$$
\Delta p=\frac{\hbar}{2s}=\frac{1.055\times10^{-34}}{4\times10^{-9}}.
$$

Therefore,

$$
\boxed{\Delta p=2.64\times10^{-26}\ \text{kg m s}^{-1}.}
$$

When the width is doubled, $s'=4\times10^{-9}\ \text{m}$. The new minimum momentum uncertainty is

$$
\boxed{\Delta p'=\frac{\hbar}{2s'}=1.32\times10^{-26}\ \text{kg m s}^{-1}.}
$$

Thus doubling the position width halves the momentum width for a minimum uncertainty packet.

## Questions

### Short Answer Questions (3 Marks)

1. Define a linear operator and give an example of a linear differential operator.
2. Write the position, momentum and kinetic energy operators in the position representation.
3. Write the Hamiltonian operator of a particle in a one-dimensional potential.
4. Explain the significance of the domain of a differential operator.
5. Define commutator and write the fundamental position–momentum commutation relation.
6. Write the Hermitian condition for an operator acting on wavefunctions.
7. Explain why boundary conditions are important when verifying the Hermitian nature of momentum.
8. Define eigenfunction and eigenvalue of an operator with a quantum mechanical example.
9. Define Hilbert space. What is meant by completeness?
10. Distinguish between finite-dimensional and infinite-dimensional Hilbert spaces with examples.
11. Define a square-integrable function.
12. Explain the meaning of $L^2(\mathbb R)$ in quantum mechanics.
13. Write the inner product and normalisation condition for wavefunctions on the real line.
14. Explain the relation between a state ket and its position-space wavefunction.
15. Why does an overall phase factor not affect measurement probabilities?
16. Define a projection operator onto a normalised basis vector.
17. State the completeness relation for a discrete orthonormal basis.
18. Distinguish between discrete and continuous spectra with examples.
19. Explain why a free-particle plane wave is not square-integrable on the real line.
20. Write the continuous-basis expansion and explain the meaning of delta-normalisation.
21. Define a quantum mechanical observable.
22. State the generalised statistical interpretation for a discrete nondegenerate observable.
23. How is the probability of a degenerate eigenvalue obtained?
24. Write the probability of finding a continuous observable in a specified interval.
25. What is the physical significance of the momentum-space wavefunction?
26. Define expectation value and write its operator expression.
27. Explain why an expectation value need not be a possible single measurement result.
28. Define variance and uncertainty of an observable.
29. Write the expression for uncertainty in terms of $\langle A\rangle$ and $\langle A^2\rangle$.
30. What is the uncertainty of an observable in one of its eigenstates?
31. State the measurement postulate for an ideal nondegenerate projective measurement.
32. What is meant by collapse of the state?
33. Explain the result of repeating an ideal measurement immediately on the same system.
34. What are compatible observables?
35. Explain the connection between commuting operators and common eigenstates.
36. State the generalised uncertainty principle.
37. State the Cauchy–Schwarz inequality used in the proof of the generalised uncertainty principle.
38. Does a vanishing expectation value of the commutator necessarily imply that both uncertainties are zero? Explain.
39. State the position–momentum uncertainty relation and its physical meaning.
40. Define a wave packet.
41. What is meant by a minimum uncertainty wave packet?
42. Write the form of a minimum uncertainty Gaussian wave packet.
43. Write the position probability density of a Gaussian packet of width $s$ centred at $x_0$.
44. Explain the relation between the position and momentum widths of a minimum uncertainty packet.
45. Apply the momentum operator to $e^{ikx}$ and identify its momentum eigenvalue.
46. Apply the kinetic energy operator to $\cos(kx)$ and identify its kinetic energy eigenvalue.
47. Determine whether $e^{-\alpha|x|}$, $\alpha>0$, is square-integrable on the real line.
48. Normalise the state $|\psi\rangle=2|1\rangle+i|2\rangle$ for orthonormal kets $|1\rangle,|2\rangle$.
49. A normalised state is $(|a_1\rangle+2|a_2\rangle)/\sqrt5$. Find the probabilities of the two eigenvalues.
50. An observable has eigenvalues $2$ and $6$, with probabilities $1/4$ and $3/4$. Calculate its expectation value.
51. A state has $\langle A\rangle=3$ and $\langle A^2\rangle=13$ in consistent units. Find its uncertainty.
52. A particle has position uncertainty $10^{-9}$ m. Calculate its minimum momentum uncertainty.
53. A Gaussian minimum uncertainty packet has width $5\times10^{-9}$ m. Calculate its momentum uncertainty.
54. State what happens to the position and momentum widths of a minimum uncertainty packet if its position width is reduced to half its original value.

### Short Essay Questions (8 Marks)

1. Explain quantum mechanical operators as linear transformations. Discuss the action of the position, momentum and Hamiltonian operators, with an example.
2. Define the commutator of two operators. Obtain $[\hat x,\hat p]=i\hbar\hat I$ by applying the two operator products to an arbitrary differentiable function.
3. State the Hermitian condition for an operator acting on functions. Verify this condition for the position and momentum operators on the real line, stating the boundary conditions used.
4. Explain Hilbert space, completeness, square-integrability and the inner product of wavefunctions. Distinguish between a normalisable wave packet and a free-particle plane wave.
5. Explain state vectors, basis expansions and projection operators. Derive the completeness relation for a discrete orthonormal basis.
6. Explain the generalised statistical interpretation for observables having discrete and continuous spectra. Explain the meaning of the corresponding probabilities and probability densities.
7. Starting from the generalised statistical interpretation, derive the expectation value formula $\langle A\rangle=\langle\psi|\hat A|\psi\rangle$. Obtain the expression for the variance of an observable.
8. Explain the ideal measurement postulate, state reduction and the result of successive measurements. Discuss the case of a degenerate eigenvalue in terms of a projection operator.
9. Discuss compatible observables. Show that commuting Hermitian operators with a nondegenerate discrete spectrum possess common eigenvectors. Explain the significance of noncommutation for position and momentum.
10. State and prove the generalised uncertainty principle using the Cauchy–Schwarz inequality.
11. Obtain the position–momentum uncertainty relation from the generalised uncertainty principle. Explain its physical significance and distinguish intrinsic uncertainty from measurement error.
12. Define a minimum uncertainty wave packet. Starting from the equality condition in the generalised uncertainty principle, obtain its Gaussian form.
13. Show that the Gaussian packet in equation (30) has position uncertainty $s$ and momentum uncertainty $\hbar/(2s)$. Hence verify the minimum uncertainty relation.
14. Explain the minimum uncertainty wave packet with a labelled graph of the position and momentum probability densities. Discuss the effect of changing the position width.
15. A normalised state is $|\psi\rangle=(2|a_1\rangle+i|a_2\rangle)/\sqrt5$, where the eigenvalues of $\hat A$ are $1$ and $4$. Find the probabilities, expectation value and uncertainty of $A$. State the state immediately after a measurement giving $4$.
16. A particle in an infinite square well has the state $|\psi\rangle=(|1\rangle+2|2\rangle)/\sqrt5$. If $E_n=n^2E_0$, calculate the possible energy results, their probabilities, the expectation value of energy and the energy uncertainty.
17. The observables $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ act on a two-state system. For the initial state $(1,1)^T/\sqrt2$, find the probabilities of the results of a measurement of $A$. If the result is $+1$, determine the new state and the probabilities for a subsequent measurement of $B$.
18. For $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ and $B=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$, calculate $[A,B]$. In the state $(1,0)^T$, evaluate $\Delta A$, $\Delta B$ and the lower bound in the generalised uncertainty relation. Verify the relation.
19. An electron is localised with a position uncertainty of $0.20$ nm. Calculate its minimum momentum uncertainty and the corresponding minimum nonrelativistic velocity uncertainty. Explain how the result changes if the position uncertainty is halved.
20. A particle is described by a Gaussian packet of the form in equation (30) with $s=0.50$ nm. Calculate the position and momentum uncertainties and their product. Find the momentum uncertainty when a second minimum uncertainty packet has three times the position width.
