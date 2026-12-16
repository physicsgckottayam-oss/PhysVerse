---
course: Foundations of Physics
module: 1
title: How Physics Describe Things
---

# Module 1: How Physics Describe Things

Physics is the study of matter, energy and the interactions between them. It aims to understand natural phenomena through observation, measurement, experiments and mathematical reasoning. To describe the motion of a body, for example, we need to specify its position and how its position changes with time. We must also know the units in which these quantities are measured.

This module introduces physical measurements, vector algebra and the description of motion. The description of motion without considering its causes is called **kinematics**.

## 1.1 The nature of physics, standards and units

### The nature of physics

Physics seeks general principles that explain many different observations. For example, the same laws of mechanics can be used to describe a falling stone and the motion of a planet. A physical law expresses an experimentally established relationship between physical quantities. A physical theory provides a systematic explanation of observations and makes predictions that can be tested.

A physical model is a simplified description of a real system. For example, while studying the motion of a ball, we may treat it as a particle having mass but negligible size. We may neglect air resistance when its effect is small. Such approximations simplify calculations, but the results are valid only under the stated conditions.

### Solving physics problems

A useful method of solving a physics problem is to identify the physical principle involved, draw a suitable diagram, list the known and unknown quantities, and select the relevant equations. Convert the quantities to consistent units before substitution. Obtain the result algebraically where possible, substitute numerical values, and check the units and the reasonableness of the answer.

### Physical quantities and standards

A physical quantity is a property that can be measured and expressed in terms of a number and a unit. For example, when the length of a rod is stated as 2.5 m, 2.5 is its numerical value and metre is its unit. A standard provides a reproducible reference for the unit.

The International System of Units (SI) is used in scientific measurements. The seven SI base quantities and their units are given below.

| Base quantity | SI unit | Symbol |
|---|---|---|
| Length | metre | m |
| Mass | kilogram | kg |
| Time | second | s |
| Electric current | ampere | A |
| Thermodynamic temperature | kelvin | K |
| Amount of substance | mole | mol |
| Luminous intensity | candela | cd |

The units of other quantities are obtained from the base units and are called derived units. For example, velocity has the unit $\mathrm{m\,s^{-1}}$ and acceleration has the unit $\mathrm{m\,s^{-2}}$. Force has the SI unit newton (N), where $1\,\mathrm{N}=1\,\mathrm{kg\,m\,s^{-2}}$.

Prefixes are used to express very large and very small quantities conveniently.

| Prefix | Symbol | Factor |
|---|---|---|
| giga | G | $10^9$ |
| mega | M | $10^6$ |
| kilo | k | $10^3$ |
| centi | c | $10^{-2}$ |
| milli | m | $10^{-3}$ |
| micro | $\mu$ | $10^{-6}$ |
| nano | n | $10^{-9}$ |

### Consistency and conversion of units

The physical quantities on the two sides of a correct physical equation must have the same dimensions. Dimensions express a quantity in terms of fundamental quantities such as mass $M$, length $L$ and time $T$.

For example, the dimensions of displacement, velocity and acceleration are $[L]$, $[LT^{-1}]$ and $[LT^{-2}]$, respectively. Consider the equation $v=u+at$, where $u$ and $v$ are velocities, $a$ is acceleration and $t$ is time. The dimensions of $at$ are $[LT^{-2}][T]=[LT^{-1}]$. Therefore, all the terms have the dimensions of velocity. The equation is dimensionally consistent. Dimensional consistency is necessary, but it does not by itself prove that an equation is physically correct.

A unit conversion changes the numerical value and unit without changing the physical quantity. We multiply by a conversion factor equal to unity and cancel the original unit.

**Example 1.** Convert $72\,\mathrm{km\,h^{-1}}$ into SI units.

Since $1\,\mathrm{km}=1000\,\mathrm m$ and $1\,\mathrm h=3600\,\mathrm s$,

$$
72\frac{\mathrm{km}}{\mathrm h}\times\frac{1000\,\mathrm m}{1\,\mathrm{km}}\times\frac{1\,\mathrm h}{3600\,\mathrm s}=20\,\mathrm{m\,s^{-1}}
$$

**Example 2.** Convert $250\,\mathrm{cm^2}$ into square metres. Since $1\,\mathrm{cm}=10^{-2}\,\mathrm m$, the conversion factor must be squared:

$$
250\,\mathrm{cm^2}=250(10^{-2}\,\mathrm m)^2=2.50\times10^{-2}\,\mathrm{m^2}.
$$

### Uncertainty in measurement

Every experimental measurement has some uncertainty. The result may be limited by the least count of an instrument, the method of measurement or variations in repeated readings. **Accuracy** refers to closeness to the true or accepted value, whereas **precision** refers to the agreement among repeated measurements. A set of readings can be precise without being accurate if a systematic error is present.

If the measured value of a quantity is $x$ and its estimated absolute uncertainty is $\Delta x$, the result is written as

$$
x\pm\Delta x. \tag{1}
$$

The absolute uncertainty has the same unit as the measured quantity. The relative uncertainty and percentage uncertainty are

$$
\text{Relative uncertainty}=\frac{\Delta x}{|x|},\qquad \text{Percentage uncertainty}=\frac{\Delta x}{|x|}\times100\%. \tag{2}
$$

**Example.** The measured length of a rod is $(20.0\pm0.1)\,\mathrm{cm}$. Its relative uncertainty is $0.1/20.0=0.005$. The percentage uncertainty is $0.005\times100\%=0.5\%$.

### Significant figures

The significant figures in a measured quantity are the digits that convey information about the precision of the measurement. For example, a length recorded as 3.42 cm has three significant figures. The final digit is the least certain digit.

The following rules are useful in counting significant figures.

- All nonzero digits are significant. Thus, 2.35 has three significant figures.
- Zeros between nonzero digits are significant. Thus, 1.005 has four significant figures.
- Leading zeros are not significant. Thus, 0.0042 has two significant figures.
- Trailing zeros after a decimal point are significant. Thus, 4.200 has four significant figures.
- Trailing zeros in whole numbers can be ambiguous. Scientific notation removes this ambiguity: $2.0\times10^3$ has two significant figures, while $2.000\times10^3$ has four.

For addition and subtraction, round the result to the least precise decimal place among the measured quantities. For multiplication and division, round the result to the smallest number of significant figures among the measured factors. Exact counted numbers and exact conversion factors do not limit the number of significant figures. Keep additional digits during intermediate calculations and round at the end.

**Example.** The sum of 12.36 cm and 1.2 cm is 13.56 cm. Since the second measurement is precise only to the tenths place, the result is 13.6 cm. The area of a rectangle having sides 4.2 cm and 3.15 cm is $13.23\,\mathrm{cm^2}$ before rounding. The area should be reported as $13\,\mathrm{cm^2}$ (two significant figures).

### Estimates and orders of magnitude

An estimate is an approximate value obtained using reasonable assumptions. Estimates are useful for checking whether calculated results are realistic. Scientific notation expresses a number in the form $a\times10^n$, where $1\leq a<10$.

The order of magnitude is the power of ten nearest to a quantity on a logarithmic scale. In this convention, if $a<\sqrt{10}\simeq3.16$, the order of magnitude is $10^n$; if $a>\sqrt{10}$, it is $10^{n+1}$. Thus, the order of magnitude of $2\times10^6$ is $10^6$, and that of $8\times10^6$ is $10^7$.

**Example.** Estimate the number of seconds in one year. Taking one year as approximately 365 days,

$$
365\times24\times3600\,\mathrm s\simeq3.15\times10^7\,\mathrm s.
$$

Thus, a year contains approximately $3\times10^7$ seconds.

## 1.2 Vectors and vector addition

A scalar is a physical quantity having magnitude but no direction. Mass, time, temperature and energy are scalars. A vector is a physical quantity having both magnitude and direction and obeying the rules of vector addition. Displacement, velocity, acceleration and force are vectors.

A vector is represented by a directed line segment. The length of the arrow represents its magnitude, and the arrowhead indicates its direction. A vector is denoted by $\mathbf A$, and its magnitude by $A=|\mathbf A|$.

### Addition and subtraction of vectors

When two vectors $\mathbf A$ and $\mathbf B$ are added, the resulting vector is called the resultant.

$$
\mathbf R=\mathbf A+\mathbf B. \tag{3}
$$

In the triangle law of vector addition, the tail of the second vector is placed at the head of the first vector. The resultant is drawn from the tail of the first vector to the head of the second vector. In the parallelogram law, the vectors are drawn from a common point and a parallelogram is completed. Its diagonal starting from the common point represents their resultant.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 190" width="450" style="max-width:100%;height:auto" role="img" aria-label="Vector addition by the triangle and parallelogram laws. The solid diagonal R represents A + B." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><text x="110" y="22" fill="currentColor" stroke="none" text-anchor="middle">Triangle law</text><text x="340" y="22" fill="currentColor" stroke="none" text-anchor="middle">Parallelogram law</text><line x1="28" y1="154" x2="128" y2="154" /><polygon points="128.00,154.00 120.80,157.48 120.80,150.52" fill="currentColor" stroke="none"/><text x="75" y="174" fill="currentColor" stroke="none" >A</text><line x1="128" y1="154" x2="186" y2="65" /><polygon points="186.00,65.00 184.98,72.94 179.15,69.14" fill="currentColor" stroke="none"/><text x="166" y="116" fill="currentColor" stroke="none" >B</text><line x1="28" y1="154" x2="186" y2="65" stroke-width="2.1"/><polygon points="186.00,65.00 181.43,71.57 178.02,65.50" fill="currentColor" stroke="none"/><text x="93" y="94" fill="currentColor" stroke="none" >R</text><circle cx="28" cy="154" r="2.5" fill="currentColor"/><line x1="258" y1="154" x2="358" y2="154" /><polygon points="358.00,154.00 350.80,157.48 350.80,150.52" fill="currentColor" stroke="none"/><text x="305" y="174" fill="currentColor" stroke="none" >A</text><line x1="358" y1="154" x2="416" y2="65" /><polygon points="416.00,65.00 414.98,72.94 409.15,69.14" fill="currentColor" stroke="none"/><text x="396" y="116" fill="currentColor" stroke="none" >B</text><line x1="258" y1="154" x2="416" y2="65" stroke-width="2.1"/><polygon points="416.00,65.00 411.43,71.57 408.02,65.50" fill="currentColor" stroke="none"/><text x="323" y="94" fill="currentColor" stroke="none" >R</text><circle cx="258" cy="154" r="2.5" fill="currentColor"/><line x1="258" y1="154" x2="316" y2="65" /><polygon points="316.00,65.00 314.98,72.94 309.15,69.14" fill="currentColor" stroke="none"/><text x="273" y="105" fill="currentColor" stroke="none" >B</text><line x1="316" y1="65" x2="416" y2="65" stroke-dasharray="4 3"/><text x="363" y="57" fill="currentColor" stroke="none" >A</text><path d="M 286 154 A 28 28 0 0 0 273.3 130.5" /><text x="292" y="141" fill="currentColor" stroke="none" >θ</text></svg>
<figcaption>Fig. 1. Vector addition by the triangle and parallelogram laws. The solid diagonal R represents A + B.</figcaption>
</figure>

If $\theta$ is the angle between $\mathbf A$ and $\mathbf B$, the cosine rule gives the magnitude of the resultant:

$$
R=\sqrt{A^2+B^2+2AB\cos\theta}. \tag{4}
$$

If $\mathbf A$ lies along the horizontal direction, the components of the resultant parallel and perpendicular to it are $A+B\cos\theta$ and $B\sin\theta$. Hence, the angle $\alpha$ made by the resultant with $\mathbf A$ satisfies

$$
\tan\alpha=\frac{B\sin\theta}{A+B\cos\theta}. \tag{5}
$$

The correct quadrant is determined from the signs of the two components. Vector addition is commutative and associative. The negative of a vector has the same magnitude but opposite direction. Subtraction is performed by adding the negative vector: $\mathbf A-\mathbf B=\mathbf A+(-\mathbf B)$.

### Components and unit vectors

A vector can be resolved into components along mutually perpendicular coordinate axes. If a vector $\mathbf A$ in the $xy$-plane makes an angle $\theta$ with the positive $x$-axis, its signed components are

$$
A_x=A\cos\theta,\qquad A_y=A\sin\theta. \tag{6}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 207" width="390" style="max-width:100%;height:auto" role="img" aria-label="Resolution of a vector into its rectangular components along the x- and y-axes." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="60" y1="172" x2="352" y2="172" /><polygon points="352.00,172.00 344.80,175.48 344.80,168.52" fill="currentColor" stroke="none"/><line x1="60" y1="172" x2="60" y2="26" /><polygon points="60.00,26.00 63.48,33.20 56.52,33.20" fill="currentColor" stroke="none"/><text x="360" y="176" fill="currentColor" stroke="none" >x</text><text x="53" y="20" fill="currentColor" stroke="none" >y</text><text x="43" y="190" fill="currentColor" stroke="none" >O</text><line x1="60" y1="172" x2="268" y2="52" stroke-width="2"/><polygon points="268.00,52.00 263.50,58.61 260.02,52.59" fill="currentColor" stroke="none"/><text x="152" y="96" fill="currentColor" stroke="none" >A</text><line x1="268" y1="52" x2="268" y2="172" stroke-dasharray="4 4"/><line x1="60" y1="52" x2="268" y2="52" stroke-dasharray="4 4"/><line x1="60" y1="172" x2="268" y2="172" stroke-width="2"/><polygon points="268.00,172.00 260.80,175.48 260.80,168.52" fill="currentColor" stroke="none"/><line x1="60" y1="172" x2="60" y2="52" stroke-width="2"/><polygon points="60.00,52.00 63.48,59.20 56.52,59.20" fill="currentColor" stroke="none"/><text x="158" y="190" fill="currentColor" stroke="none" >Aₓ</text><text x="27" y="112" fill="currentColor" stroke="none" >Aᵧ</text><path d="M 102 172 A 42 42 0 0 0 96.37 151" /><text x="112" y="161" fill="currentColor" stroke="none" >θ</text><circle cx="268" cy="52" r="3" fill="currentColor"/></svg>
<figcaption>Fig. 2. Resolution of a vector into its rectangular components along the x- and y-axes.</figcaption>
</figure>

A unit vector is a vector of magnitude one. The unit vectors along the positive $x$-, $y$- and $z$-axes are represented by $\hat{\mathbf i}$, $\hat{\mathbf j}$ and $\hat{\mathbf k}$, respectively.

A three-dimensional vector is expressed as

$$
\mathbf A=A_x\hat{\mathbf i}+A_y\hat{\mathbf j}+A_z\hat{\mathbf k}. \tag{7}
$$

By Pythagoras' theorem, its magnitude is

$$
A=\sqrt{A_x^2+A_y^2+A_z^2}. \tag{8}
$$

A unit vector along a nonzero vector $\mathbf A$ is

$$
\hat{\mathbf A}=\frac{\mathbf A}{|\mathbf A|}. \tag{9}
$$

When vectors are added, corresponding components are added separately. For $\mathbf R=\mathbf A+\mathbf B$,

$$
R_x=A_x+B_x,\quad R_y=A_y+B_y,\quad R_z=A_z+B_z. \tag{10}
$$

**Example.** A student walks 3 m east and then 4 m north. Taking east along the positive $x$-axis and north along the positive $y$-axis, the resultant displacement is

$$
\mathbf R=(3\hat{\mathbf i}+4\hat{\mathbf j})\,\mathrm m.
$$

Its magnitude is $R=\sqrt{3^2+4^2}=5\,\mathrm m$. Its direction is $\alpha=\tan^{-1}(4/3)=53.1^\circ$ north of east. The distance walked is 7 m, which is different from the magnitude of displacement.

### Products of vectors

Two important products of vectors are the scalar product and the vector product.

The **scalar product (dot product)** of two vectors is defined as

$$
\boxed{\mathbf A\cdot\mathbf B=AB\cos\theta} \tag{11}
$$

where $\theta$ is the angle between the vectors. Its result is a scalar. It is the magnitude of one vector multiplied by the signed projection of the other vector along it. In Cartesian coordinates,

$$
\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z. \tag{12}
$$

The scalar product is zero for perpendicular vectors and satisfies $\mathbf A\cdot\mathbf A=A^2$. It is commutative. A physical example is work done by a constant force $\mathbf F$ during displacement $\mathbf s$, namely $W=\mathbf F\cdot\mathbf s$.

The **vector product (cross product)** is defined by

$$
\boxed{\mathbf A\times\mathbf B=AB\sin\theta\,\hat{\mathbf n}} \tag{13}
$$

where $\hat{\mathbf n}$ is a unit vector perpendicular to the plane containing the two vectors. Its direction is determined using the right-hand rule: curl the fingers of the right hand from $\mathbf A$ towards $\mathbf B$ through the smaller angle; the thumb gives the direction of $\mathbf A\times\mathbf B$. Its magnitude equals the area of the parallelogram formed by the vectors. The cross product is zero for parallel or antiparallel vectors. Reversing the order reverses the direction: $\mathbf B\times\mathbf A=-\mathbf A\times\mathbf B$.

In a right-handed Cartesian coordinate system,

$$
\hat{\mathbf i}\times\hat{\mathbf j}=\hat{\mathbf k},\qquad \hat{\mathbf j}\times\hat{\mathbf k}=\hat{\mathbf i},\qquad \hat{\mathbf k}\times\hat{\mathbf i}=\hat{\mathbf j}.
$$

The cross product in component form is

$$
\mathbf A\times\mathbf B=\begin{vmatrix}\hat{\mathbf i}&\hat{\mathbf j}&\hat{\mathbf k}\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}. \tag{14}
$$

Expanding the determinant gives

$$
\begin{aligned}\mathbf A\times\mathbf B={}&(A_yB_z-A_zB_y)\hat{\mathbf i}\\&+(A_zB_x-A_xB_z)\hat{\mathbf j}\\&+(A_xB_y-A_yB_x)\hat{\mathbf k}.\end{aligned}
$$

The torque due to a force $\mathbf F$ about a point is an example of a vector product: $\boldsymbol{\tau}=\mathbf r\times\mathbf F$, where $\mathbf r$ is the position vector from the point to the point of application of the force.

| Scalar product | Vector product |
|---|---|
| $\mathbf A\cdot\mathbf B=AB\cos\theta$ | $|\mathbf A\times\mathbf B|=AB\sin\theta$ |
| Result is a scalar. | Result is a vector. |
| Zero for perpendicular vectors. | Zero for parallel or antiparallel vectors. |
| Commutative. | Reversing the order changes the sign. |

**Example.** Find the scalar and vector products of $\mathbf A=2\hat{\mathbf i}+3\hat{\mathbf j}$ and $\mathbf B=4\hat{\mathbf i}-\hat{\mathbf j}$.

$$
\mathbf A\cdot\mathbf B=(2)(4)+(3)(-1)=5.
$$

Since both vectors lie in the $xy$-plane, the cross product has only a $z$-component.

$$
\mathbf A\times\mathbf B=[2(-1)-3(4)]\hat{\mathbf k}=-14\hat{\mathbf k}.
$$

## 1.3 Displacement, time, velocity and acceleration

### Position, distance and displacement

To describe motion along a straight line, choose an origin and a positive direction along the $x$-axis. The position of the body at time $t$ is specified by its coordinate $x(t)$. Suppose its position changes from $x_1$ at time $t_1$ to $x_2$ at time $t_2$. The displacement and elapsed time are

$$
\Delta x=x_2-x_1,\qquad \Delta t=t_2-t_1. \tag{15}
$$

Distance is the total length of the path travelled and is a nonnegative scalar. Displacement describes the change in position and may have a positive or negative component along the chosen axis. A body returning to its starting point has zero displacement, although the distance travelled is not zero.

### Average and instantaneous velocity

Average velocity is displacement divided by the time interval:

$$
\boxed{v_{\mathrm{av}}=\frac{\Delta x}{\Delta t}}. \tag{16}
$$

Average speed is total distance travelled divided by total time. It is a scalar. Velocity describes both the speed and direction of motion.

To obtain the velocity at a particular instant, consider the average velocity during a very small time interval and take the limit as the interval approaches zero. By the definition of a derivative,

$$
\boxed{v=\lim_{\Delta t\to0}\frac{\Delta x}{\Delta t}=\frac{dx}{dt}}. \tag{17}
$$

This is called instantaneous velocity. The instantaneous speed is the magnitude $|v|$ of the velocity. Both speed and velocity have the SI unit $\mathrm{m\,s^{-1}}$.

### Position-time graph

In a position-time graph, time is plotted on the horizontal axis and position on the vertical axis. The slope of the straight line joining two points on the graph gives the average velocity during the corresponding time interval. The slope of the tangent to the curve at a point gives the instantaneous velocity at that instant.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 240" width="430" style="max-width:100%;height:auto" role="img" aria-label="Position-time curve. The dashed secant through P and Q gives the average velocity; the dotted tangent at P gives the instantaneous velocity." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="50" y1="205" x2="391" y2="205" /><polygon points="391.00,205.00 383.80,208.48 383.80,201.52" fill="currentColor" stroke="none"/><line x1="50" y1="205" x2="50" y2="28" /><polygon points="50.00,28.00 53.48,35.20 46.52,35.20" fill="currentColor" stroke="none"/><text x="395" y="209" fill="currentColor" stroke="none" >t</text><text x="27" y="22" fill="currentColor" stroke="none" >x</text><text x="34" y="222" fill="currentColor" stroke="none" >O</text><polyline points="50.00,205.00 52.60,204.99 55.19,204.96 57.79,204.91 60.39,204.84 62.98,204.75 65.58,204.64 68.18,204.51 70.77,204.36 73.37,204.19 75.97,204.00 78.56,203.79 81.16,203.56 83.76,203.31 86.35,203.03 88.95,202.74 91.55,202.43 94.14,202.10 96.74,201.75 99.34,201.38 101.93,200.99 104.53,200.58 107.13,200.15 109.72,199.70 112.32,199.22 114.92,198.73 117.51,198.22 120.11,197.69 122.71,197.14 125.30,196.57 127.90,195.97 130.50,195.36 133.09,194.73 135.69,194.08 138.29,193.41 140.88,192.72 143.48,192.00 146.08,191.27 148.67,190.52 151.27,189.75 153.87,188.96 156.46,188.14 159.06,187.31 161.66,186.46 164.25,185.59 166.85,184.69 169.45,183.78 172.04,182.85 174.64,181.90 177.24,180.92 179.83,179.93 182.43,178.92 185.03,177.88 187.62,176.83 190.22,175.76 192.82,174.67 195.41,173.55 198.01,172.42 200.61,171.27 203.20,170.09 205.80,168.90 208.40,167.69 210.99,166.45 213.59,165.20 216.19,163.93 218.78,162.63 221.38,161.32 223.98,159.99 226.57,158.63 229.17,157.26 231.77,155.86 234.36,154.45 236.96,153.02 239.56,151.56 242.15,150.09 244.75,148.59 247.35,147.08 249.94,145.55 252.54,143.99 255.14,142.42 257.73,140.82 260.33,139.21 262.93,137.57 265.52,135.92 268.12,134.24 270.72,132.55 273.31,130.83 275.91,129.10 278.51,127.34 281.10,125.57 283.70,123.77 286.30,121.96 288.89,120.12 291.49,118.27 294.09,116.39 296.68,114.50 299.28,112.58 301.88,110.65 304.47,108.69 307.07,106.72 309.67,104.72 312.26,102.71 314.86,100.67 317.46,98.62 320.05,96.54 322.65,94.44 325.25,92.33 327.84,90.19 330.44,88.04 333.04,85.86 335.63,83.66 338.23,81.45 340.83,79.21 343.42,76.96 346.02,74.68 348.62,72.38 351.21,70.07 353.81,67.73 356.41,65.37 359.00,63.00 361.60,60.60" stroke-width="2.4"/><line x1="78.7" y1="221.0" x2="341.09999999999997" y2="93.0" stroke-dasharray="6 4"/><line x1="95.1" y1="204.0" x2="255.0" y2="165.0" stroke-dasharray="2 3"/><circle cx="132" cy="195" r="3.5" fill="currentColor"/><line x1="132" y1="195" x2="132" y2="205" stroke-dasharray="3 4"/><text x="132" y="224" fill="currentColor" stroke="none" text-anchor="middle">t₁</text><circle cx="296" cy="115" r="3.5" fill="currentColor"/><line x1="296" y1="115" x2="296" y2="205" stroke-dasharray="3 4"/><text x="296" y="224" fill="currentColor" stroke="none" text-anchor="middle">t₂</text><text x="147" y="183" fill="currentColor" stroke="none" >P</text><text x="308" y="109" fill="currentColor" stroke="none" >Q</text><text x="205" y="122" fill="currentColor" stroke="none" >Secant</text><text x="212" y="191" fill="currentColor" stroke="none" >Tangent</text><text x="328" y="48" fill="currentColor" stroke="none" >x(t)</text></svg>
<figcaption>Fig. 3. Position-time curve. The dashed secant through P and Q gives the average velocity; the dotted tangent at P gives the instantaneous velocity.</figcaption>
</figure>

A horizontal position-time graph represents a body at rest. A straight line having a constant nonzero slope represents uniform velocity. A curved position-time graph indicates that the velocity changes with time.

### Average and instantaneous acceleration

Acceleration is the rate of change of velocity. If the velocity changes from $v_1$ to $v_2$ in a time interval $\Delta t$, the average acceleration is

$$
a_{\mathrm{av}}=\frac{v_2-v_1}{\Delta t}. \tag{18}
$$

The instantaneous acceleration is

$$
\boxed{a=\lim_{\Delta t\to0}\frac{\Delta v}{\Delta t}=\frac{dv}{dt}=\frac{d^2x}{dt^2}}. \tag{19}
$$

Its SI unit is $\mathrm{m\,s^{-2}}$. A negative acceleration means that acceleration is directed along the negative coordinate axis; it does not necessarily mean that the body is slowing down. The speed decreases when velocity and acceleration have opposite directions and increases when they have the same direction.

In a velocity-time graph, the slope at a point gives the instantaneous acceleration. The signed area under the graph during a time interval gives the displacement during that interval, as follows from $dx=v\,dt$.

**Example 1.** A body travels 60 m in the positive direction in 10 s and returns 20 m in the opposite direction in 5 s. Its total distance is $60+20=80\,\mathrm m$, and its displacement is $60-20=40\,\mathrm m$. Hence,

$$
\begin{aligned}\text{Average speed}&=80/15=5.33\,\mathrm{m\,s^{-1}},\\v_{\mathrm{av}}&=40/15=2.67\,\mathrm{m\,s^{-1}}.\end{aligned}
$$

**Example 2.** The position of a particle is $x=2+3t+t^2$, where $x$ is in metres and $t$ is in seconds. Using the differentiation rule $d(t^n)/dt=nt^{n-1}$, we get

$$
v=\frac{dx}{dt}=3+2t,\qquad a=\frac{dv}{dt}=2\,\mathrm{m\,s^{-2}}.
$$

At $t=4\,\mathrm s$, $v=3+2(4)=11\,\mathrm{m\,s^{-1}}$.

## 1.4 Motion with constant acceleration, free fall and integration

### Equations of motion with constant acceleration

Consider a particle moving along a straight line with constant acceleration $a$. At $t=0$, its velocity is $u$ and position is $x_0$. At time $t$, its velocity is $v$ and displacement from the initial position is $s=x-x_0$.

Since the acceleration is constant, its average acceleration is equal to its instantaneous acceleration. Therefore,

$$
a=\frac{v-u}{t}.
$$

Multiplying by $t$ and rearranging,

$$
\boxed{v=u+at}. \tag{20}
$$

This is the first equation of motion.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 222" width="430" style="max-width:100%;height:auto" role="img" aria-label="Velocity-time graph for constant positive acceleration. The signed area under the graph is the displacement." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="54" y1="188" x2="394" y2="188" /><polygon points="394.00,188.00 386.80,191.48 386.80,184.52" fill="currentColor" stroke="none"/><line x1="54" y1="188" x2="54" y2="25" /><polygon points="54.00,25.00 57.48,32.20 50.52,32.20" fill="currentColor" stroke="none"/><text x="403" y="191" fill="currentColor" stroke="none" >t</text><text x="30" y="23" fill="currentColor" stroke="none" >v</text><text x="37" y="206" fill="currentColor" stroke="none" >O</text><path d="M 54 143 L 316 53 L 316 188 L 54 188 Z" fill="currentColor" fill-opacity=".09" stroke="none"/><line x1="54" y1="143" x2="316" y2="53" stroke-width="2.3"/><line x1="316" y1="53" x2="316" y2="188" stroke-dasharray="4 3"/><line x1="54" y1="53" x2="316" y2="53" stroke-dasharray="4 3"/><line x1="54" y1="143" x2="316" y2="143" stroke-dasharray="4 3"/><text x="40" y="148" fill="currentColor" stroke="none" text-anchor="end">u</text><text x="40" y="58" fill="currentColor" stroke="none" text-anchor="end">v</text><text x="316" y="207" fill="currentColor" stroke="none" text-anchor="middle">t</text><text x="165" y="170" fill="currentColor" stroke="none" text-anchor="middle">ut</text><text x="244" y="117" fill="currentColor" stroke="none" text-anchor="middle">½at²</text><text x="147" y="79" fill="currentColor" stroke="none" >Slope = a</text></svg>
<figcaption>Fig. 4. Velocity-time graph for constant positive acceleration. The signed area under the graph is the displacement.</figcaption>
</figure>

For constant acceleration, velocity changes linearly with time. The average velocity is the arithmetic mean of the initial and final velocities:

$$
v_{\mathrm{av}}=\frac{u+v}{2}.
$$

From the definition of average velocity, $s=v_{\mathrm{av}}t$. Therefore,

$$
s=\frac{u+v}{2}t.
$$

Substituting $v=u+at$,

$$
\begin{aligned}s&=\frac{u+u+at}{2}t\\&=ut+\frac12at^2.\end{aligned}
$$

Hence,

$$
\boxed{s=ut+\frac12at^2}. \tag{21}
$$

This is the second equation of motion. The position of the particle is $x=x_0+ut+\tfrac12at^2$.

To eliminate time, use the relations

$$
v-u=at,\qquad s=\frac{u+v}{2}t.
$$

Multiplying the second equation by $2a$,

$$
\begin{aligned}2as&=(u+v)at\\&=(u+v)(v-u)\\&=v^2-u^2.\end{aligned}
$$

Therefore,

$$
\boxed{v^2=u^2+2as}. \tag{22}
$$

This is the third equation of motion. These equations apply only to motion with constant acceleration. All velocity, acceleration and displacement components must be assigned signs using the same positive direction.

**Example 1.** A car starting from rest accelerates uniformly at $2\,\mathrm{m\,s^{-2}}$ for 5 s. Find its final velocity and displacement.

Here $u=0$, $a=2\,\mathrm{m\,s^{-2}}$ and $t=5\,\mathrm s$.

$$
v=u+at=0+2(5)=10\,\mathrm{m\,s^{-1}}.
$$

$$
s=ut+\frac12at^2=0+\frac12(2)(5^2)=25\,\mathrm m.
$$

**Example 2.** A car moving at $20\,\mathrm{m\,s^{-1}}$ is brought to rest with a constant acceleration of $-4\,\mathrm{m\,s^{-2}}$. Find its stopping time and distance.

Using $v=u+at$,

$$
0=20-4t\quad\Rightarrow\quad t=5\,\mathrm s.
$$

Using $v^2=u^2+2as$,

$$
0=20^2+2(-4)s\quad\Rightarrow\quad s=50\,\mathrm m.
$$

### Freely falling bodies

A body is said to be in free fall when gravity is the only force acting on it. Near the surface of the Earth, neglecting air resistance and variations in gravity with height, a freely falling body has constant downward acceleration of magnitude $g\simeq9.8\,\mathrm{m\,s^{-2}}$.

The acceleration due to gravity is independent of the mass of the falling body under these assumptions. The equations of motion with constant acceleration are applicable to free fall.

Choosing vertically upward as positive, $a=-g$. If a body starts from height $y_0$ with vertical velocity $u$, then

$$
\boxed{v=u-gt,\qquad y=y_0+ut-\frac12gt^2} \tag{23}
$$

and

$$
v^2=u^2-2g(y-y_0). \tag{24}
$$

For a body dropped from rest, $u=0$. Its downward displacement after time $t$ is $\tfrac12gt^2$, and its speed is $gt$.

For a body projected vertically upwards, the velocity decreases until it becomes zero at the highest point. The acceleration remains downward even at that point. The time to reach the highest point is obtained by setting $v=0$ in $v=u-gt$:

$$
t_{\mathrm{up}}=\frac ug.
$$

The maximum height above the point of projection is obtained by setting $v=0$ and $y-y_0=H$ in equation (24):

$$
0=u^2-2gH\quad\Rightarrow\quad\boxed{H=\frac{u^2}{2g}}. \tag{25}
$$

If the body returns to its initial height, its total time of flight is $2u/g$.

**Example.** A stone is dropped from a height of 19.6 m. Find the time taken to reach the ground and its speed just before impact. Taking downward as positive, $s=19.6\,\mathrm m$, $u=0$, $a=9.8\,\mathrm{m\,s^{-2}}$.

$$
19.6=\frac12(9.8)t^2\quad\Rightarrow\quad t=2\,\mathrm s.
$$

$$
v=gt=(9.8)(2)=19.6\,\mathrm{m\,s^{-1}}.
$$

The velocity is directed downwards.

### Velocity and position by integration

When acceleration varies with time, the constant-acceleration equations cannot in general be used. However, velocity and position can be determined by integration.

Since acceleration is $a=dv/dt$, we can write $dv=a(t)\,dt$. Integrating between an initial instant $t_0$ and a later instant $t$,

$$
\int_{v_0}^{v(t)}dv=\int_{t_0}^{t}a(t')\,dt'.
$$

The variable $t'$ represents the time variable within the integral. Evaluating the left-hand side,

$$
\boxed{v(t)=v_0+\int_{t_0}^{t}a(t')\,dt'}. \tag{26}
$$

Thus, the change in velocity equals the signed area under the acceleration-time graph.

Similarly, $v=dx/dt$ gives $dx=v(t)\,dt$. Integrating,

$$
\int_{x_0}^{x(t)}dx=\int_{t_0}^{t}v(t')\,dt'.
$$

Therefore,

$$
\boxed{x(t)=x_0+\int_{t_0}^{t}v(t')\,dt'}. \tag{27}
$$

The integral of velocity gives displacement, not necessarily distance travelled. For constant acceleration and $t_0=0$, equation (26) gives $v=u+at$, and equation (27) gives $x=x_0+ut+\tfrac12at^2$.

**Example.** The acceleration of a particle is $a(t)=6t$, in SI units. At $t=0$ its velocity is $2\,\mathrm{m\,s^{-1}}$ and position is 1 m. Find its velocity and position at $t=2\,\mathrm s$.

Using $\int t^n dt=t^{n+1}/(n+1)+C$ for $n\ne-1$,

$$
\begin{aligned}v(t)&=2+\int_0^t6t'\,dt'\\&=2+[3t'^2]_0^t\\&=2+3t^2.\end{aligned}
$$

Hence $v(2)=2+3(2^2)=14\,\mathrm{m\,s^{-1}}$.

$$
\begin{aligned}x(t)&=1+\int_0^t(2+3t'^2)\,dt'\\&=1+[2t'+t'^3]_0^t\\&=1+2t+t^3.\end{aligned}
$$

At $t=2\,\mathrm s$, $x=1+4+8=13\,\mathrm m$.

## 1.5 Position, velocity and acceleration vectors

In general, a particle may move in two or three dimensions. Its position can be described by a position vector measured from a chosen origin.

$$
\boxed{\mathbf r(t)=x(t)\hat{\mathbf i}+y(t)\hat{\mathbf j}+z(t)\hat{\mathbf k}}. \tag{28}
$$

If the particle moves from position $\mathbf r_1$ to position $\mathbf r_2$, its displacement vector is $\Delta\mathbf r=\mathbf r_2-\mathbf r_1$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 248" width="440" style="max-width:100%;height:auto" role="img" aria-label="Position vectors, displacement and instantaneous velocity of a particle moving along a curved path. Velocity is tangent to the path." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="48" y1="218" x2="402" y2="218" /><polygon points="402.00,218.00 394.80,221.48 394.80,214.52" fill="currentColor" stroke="none"/><line x1="48" y1="218" x2="48" y2="23" /><polygon points="48.00,23.00 51.48,30.20 44.52,30.20" fill="currentColor" stroke="none"/><text x="409" y="223" fill="currentColor" stroke="none" >x</text><text x="33" y="18" fill="currentColor" stroke="none" >y</text><text x="34" y="235" fill="currentColor" stroke="none" >O</text><path d="M 70 170 Q 212.5 97.5 355 90" stroke-width="2.1"/><line x1="48" y1="218" x2="141.25" y2="137.8125" /><polygon points="141.25,137.81 138.06,145.15 133.52,139.87" fill="currentColor" stroke="none"/><line x1="48" y1="218" x2="275.2" y2="99.296" /><polygon points="275.20,99.30 270.43,105.72 267.20,99.55" fill="currentColor" stroke="none"/><text x="84" y="180" fill="currentColor" stroke="none" >r₁</text><text x="172" y="178" fill="currentColor" stroke="none" >r₂</text><line x1="141.25" y1="137.8125" x2="275.2" y2="99.296" stroke-dasharray="5 3"/><polygon points="275.20,99.30 269.24,104.63 267.32,97.94" fill="currentColor" stroke="none"/><text x="211" y="120" fill="currentColor" stroke="none" >Δr</text><circle cx="141.25" cy="137.8125" r="3" fill="currentColor"/><circle cx="275.2" cy="99.296" r="3" fill="currentColor"/><text x="136.25" y="123.8125" fill="currentColor" stroke="none" >P₁</text><text x="267.2" y="85.296" fill="currentColor" stroke="none" >P₂</text><line x1="275.2" y1="99.296" x2="356.2" y2="84.68757894736842" stroke-width="2.3"/><polygon points="356.20,84.69 349.73,89.39 348.49,82.54" fill="currentColor" stroke="none"/><text x="356" y="75" fill="currentColor" stroke="none" >v₂</text></svg>
<figcaption>Fig. 5. Position vectors, displacement and instantaneous velocity of a particle moving along a curved path. Velocity is tangent to the path.</figcaption>
</figure>

The average velocity is $\Delta\mathbf r/\Delta t$. In the limit of a vanishing time interval, the displacement vector approaches the tangent direction of the path. Hence, the instantaneous velocity is

$$
\boxed{\mathbf v=\frac{d\mathbf r}{dt}=\frac{dx}{dt}\hat{\mathbf i}+\frac{dy}{dt}\hat{\mathbf j}+\frac{dz}{dt}\hat{\mathbf k}}. \tag{29}
$$

Here, the Cartesian unit vectors are constant. The velocity components are $v_x=dx/dt$, $v_y=dy/dt$ and $v_z=dz/dt$. The instantaneous velocity is tangential to the path, and its magnitude gives the speed:

$$
v=\sqrt{v_x^2+v_y^2+v_z^2}. \tag{30}
$$

The acceleration vector is the time derivative of the velocity vector:

$$
\boxed{\mathbf a=\frac{d\mathbf v}{dt}=\frac{d^2\mathbf r}{dt^2}=a_x\hat{\mathbf i}+a_y\hat{\mathbf j}+a_z\hat{\mathbf k}}. \tag{31}
$$

The components are $a_x=dv_x/dt$, $a_y=dv_y/dt$ and $a_z=dv_z/dt$. Acceleration may arise due to a change in speed, direction, or both. A body moving with constant speed along a curved path therefore has acceleration.

For a constant acceleration vector $\mathbf a$, the equations of motion can be written component by component in vector form:

$$
\boxed{\mathbf v=\mathbf u+\mathbf a t,\qquad \mathbf r=\mathbf r_0+\mathbf u t+\frac12\mathbf a t^2}. \tag{32}
$$

**Example.** The position vector of a particle is $\mathbf r=3t\hat{\mathbf i}+2t^2\hat{\mathbf j}$, with coordinates in metres and time in seconds. Find its velocity and acceleration at $t=2\,\mathrm s$.

$$
\mathbf v=\frac{d\mathbf r}{dt}=3\hat{\mathbf i}+4t\hat{\mathbf j}.
$$

At $t=2\,\mathrm s$,

$$
\mathbf v=(3\hat{\mathbf i}+8\hat{\mathbf j})\,\mathrm{m\,s^{-1}}.
$$

The speed is $\sqrt{3^2+8^2}=\sqrt{73}=8.54\,\mathrm{m\,s^{-1}}$.

$$
\boxed{\mathbf a=4\hat{\mathbf j}\,\mathrm{m\,s^{-2}}}.
$$

## 1.6 Projectile motion, motion in a circle and relative velocity

### Projectile motion

A projectile is a body given an initial velocity and allowed to move under the action of gravity alone. Examples include a ball thrown into the air and a stone projected horizontally, when air resistance is neglected.

Consider a projectile launched from the origin with speed $u$ at an angle $\theta$ above the horizontal. Choose the positive $x$-axis horizontally in the direction of projection and the positive $y$-axis vertically upwards. The acceleration components are $a_x=0$ and $a_y=-g$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 263" width="450" style="max-width:100%;height:auto" role="img" aria-label="Projectile motion for equal launch and landing heights. The velocity at the highest point is horizontal, and gravity acts downwards throughout." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="47" y1="201" x2="413" y2="201" /><polygon points="413.00,201.00 405.80,204.48 405.80,197.52" fill="currentColor" stroke="none"/><line x1="47" y1="201" x2="47" y2="25" /><polygon points="47.00,25.00 50.48,32.20 43.52,32.20" fill="currentColor" stroke="none"/><text x="421" y="205" fill="currentColor" stroke="none" >x</text><text x="31" y="20" fill="currentColor" stroke="none" >y</text><text x="32" y="219" fill="currentColor" stroke="none" >O</text><polyline points="47.00,201.00 49.67,198.19 52.33,195.43 55.00,192.71 57.67,190.04 60.33,187.42 63.00,184.85 65.67,182.32 68.33,179.84 71.00,177.41 73.67,175.03 76.33,172.69 79.00,170.40 81.67,168.16 84.33,165.96 87.00,163.81 89.67,161.71 92.33,159.66 95.00,157.65 97.67,155.69 100.33,153.78 103.00,151.91 105.67,150.09 108.33,148.32 111.00,146.60 113.67,144.92 116.33,143.29 119.00,141.71 121.67,140.18 124.33,138.69 127.00,137.25 129.67,135.86 132.33,134.51 135.00,133.21 137.67,131.96 140.33,130.76 143.00,129.60 145.67,128.49 148.33,127.43 151.00,126.41 153.67,125.44 156.33,124.52 159.00,123.65 161.67,122.82 164.33,122.04 167.00,121.31 169.67,120.63 172.33,119.99 175.00,119.40 177.67,118.86 180.33,118.36 183.00,117.91 185.67,117.51 188.33,117.16 191.00,116.85 193.67,116.59 196.33,116.38 199.00,116.21 201.67,116.09 204.33,116.02 207.00,116.00 209.67,116.02 212.33,116.09 215.00,116.21 217.67,116.38 220.33,116.59 223.00,116.85 225.67,117.16 228.33,117.51 231.00,117.91 233.67,118.36 236.33,118.86 239.00,119.40 241.67,119.99 244.33,120.63 247.00,121.31 249.67,122.04 252.33,122.82 255.00,123.65 257.67,124.52 260.33,125.44 263.00,126.41 265.67,127.43 268.33,128.49 271.00,129.60 273.67,130.76 276.33,131.96 279.00,133.21 281.67,134.51 284.33,135.86 287.00,137.25 289.67,138.69 292.33,140.18 295.00,141.71 297.67,143.29 300.33,144.92 303.00,146.60 305.67,148.32 308.33,150.09 311.00,151.91 313.67,153.78 316.33,155.69 319.00,157.65 321.67,159.66 324.33,161.71 327.00,163.81 329.67,165.96 332.33,168.16 335.00,170.40 337.67,172.69 340.33,175.03 343.00,177.41 345.67,179.84 348.33,182.32 351.00,184.85 353.67,187.42 356.33,190.04 359.00,192.71 361.67,195.43 364.33,198.19 367.00,201.00" stroke-width="2.2"/><line x1="47" y1="201" x2="101" y2="143.625" stroke-width="2"/><polygon points="101.00,143.62 98.60,151.26 93.53,146.49" fill="currentColor" stroke="none"/><text x="107" y="131" fill="currentColor" stroke="none" >u</text><line x1="101" y1="143.625" x2="101" y2="201" stroke-dasharray="4 3"/><text x="73" y="219" fill="currentColor" stroke="none" >uₓ</text><text x="107" y="178" fill="currentColor" stroke="none" >uᵧ</text><path d="M 76 201 A 29 29 0 0 0 66.9 179.9" /><text x="83" y="189" fill="currentColor" stroke="none" >θ</text><line x1="207.0" y1="116.0" x2="207.0" y2="201" stroke-dasharray="4 3"/><text x="213.0" y="166" fill="currentColor" stroke="none" >H</text><line x1="207.0" y1="116.0" x2="265.0" y2="116.0" stroke-width="2"/><polygon points="265.00,116.00 257.80,119.48 257.80,112.52" fill="currentColor" stroke="none"/><text x="225.0" y="105.0" fill="currentColor" stroke="none" >vₓ</text><line x1="299.8" y1="144.594" x2="299.8" y2="184.594" /><polygon points="299.80,184.59 296.32,177.39 303.28,177.39" fill="currentColor" stroke="none"/><text x="308.8" y="178.594" fill="currentColor" stroke="none" >g</text><line x1="47" y1="235" x2="367" y2="235" /><line x1="47" y1="230" x2="47" y2="240" /><line x1="367" y1="230" x2="367" y2="240" /><text x="207.0" y="251" fill="currentColor" stroke="none" text-anchor="middle">R</text><text x="369" y="218" fill="currentColor" stroke="none" >Landing</text></svg>
<figcaption>Fig. 6. Projectile motion for equal launch and landing heights. The velocity at the highest point is horizontal, and gravity acts downwards throughout.</figcaption>
</figure>

The initial velocity components are

$$
u_x=u\cos\theta,\qquad u_y=u\sin\theta. \tag{33}
$$

The horizontal motion is uniform because the horizontal acceleration is zero. The vertical motion has constant downward acceleration. Applying the equations of motion separately,

$$
\boxed{v_x=u\cos\theta,\qquad v_y=u\sin\theta-gt} \tag{34}
$$

and

$$
\boxed{x=u\cos\theta\,t,\qquad y=u\sin\theta\,t-\frac12gt^2}. \tag{35}
$$

Thus, horizontal and vertical motions can be treated independently, with time being common to both.

### Equation of the trajectory

For a projectile having a nonzero horizontal velocity component, the horizontal displacement equation gives

$$
t=\frac{x}{u\cos\theta}.
$$

Substitute this into the vertical displacement equation:

$$
\begin{aligned}y&=u\sin\theta\left(\frac{x}{u\cos\theta}\right)-\frac g2\left(\frac{x}{u\cos\theta}\right)^2\\&=x\tan\theta-\frac{gx^2}{2u^2\cos^2\theta}.\end{aligned}
$$

Hence,

$$
\boxed{y=x\tan\theta-\frac{g x^2}{2u^2\cos^2\theta}}. \tag{36}
$$

This is an equation of the form $y=Ax-Bx^2$, representing a parabola. Therefore, in the absence of air resistance and for uniform gravity, the path of the projectile is parabolic.

### Time of flight, maximum height and horizontal range

The following expressions assume that the projectile lands at the same height from which it is launched, and that $0<\theta<90^\circ$.

The time of flight $T$ is the total time for which the projectile remains in motion before returning to the initial height. At $t=T$, $y=0$. Hence,

$$
0=u\sin\theta\,T-\frac12gT^2=T\left(u\sin\theta-\frac12gT\right).
$$

The root $T=0$ corresponds to the instant of projection. The other root gives

$$
\boxed{T=\frac{2u\sin\theta}{g}}. \tag{37}
$$

At the highest point, the vertical component of velocity is zero. From equation (34),

$$
0=u\sin\theta-gt_H\quad\Rightarrow\quad t_H=\frac{u\sin\theta}{g}.
$$

Using the vertical equation $v_y^2=u_y^2+2a_y y$, at the maximum height $H$,

$$
0=u^2\sin^2\theta-2gH.
$$

Therefore,

$$
\boxed{H=\frac{u^2\sin^2\theta}{2g}}. \tag{38}
$$

The horizontal range $R$ is the horizontal displacement when the projectile returns to its initial height. Using $x=u\cos\theta\,t$,

$$
\begin{aligned}R&=u\cos\theta\,T\\&=u\cos\theta\frac{2u\sin\theta}{g}\\&=\frac{u^2(2\sin\theta\cos\theta)}{g}.\end{aligned}
$$

Using the trigonometric identity $2\sin\theta\cos\theta=\sin2\theta$,

$$
\boxed{R=\frac{u^2\sin2\theta}{g}}. \tag{39}
$$

For a given speed $u$, the range is maximum when $\sin2\theta=1$, that is, $\theta=45^\circ$. The maximum range is $u^2/g$. Complementary angles of projection give equal ranges under these conditions, because $\sin(180^\circ-2\theta)=\sin2\theta$.

At the highest point, the projectile still has a horizontal velocity $u\cos\theta$, and the acceleration is $-g\hat{\mathbf j}$ throughout its motion.

**Example 1.** A ball is projected with speed $20\,\mathrm{m\,s^{-1}}$ at an angle $30^\circ$ above the horizontal. Calculate its time of flight, maximum height and range, assuming it lands at its initial height. Take $g=9.8\,\mathrm{m\,s^{-2}}$.

$$
T=\frac{2(20)\sin30^\circ}{9.8}=2.04\,\mathrm s.
$$

$$
H=\frac{20^2\sin^230^\circ}{2(9.8)}=5.10\,\mathrm m.
$$

$$
R=\frac{20^2\sin60^\circ}{9.8}=35.35\,\mathrm m.
$$

**Example 2.** A stone is projected horizontally at $5\,\mathrm{m\,s^{-1}}$ from a cliff 19.6 m high. Find the time to reach the ground and the horizontal distance travelled.

The initial vertical velocity is zero. Taking upward as positive, the vertical displacement at impact is $-19.6\,\mathrm m$.

$$
-19.6=-\frac12(9.8)t^2\quad\Rightarrow\quad t=2\,\mathrm s.
$$

The horizontal distance is $x=u_xt=(5)(2)=10\,\mathrm m$. Notice that the level-ground range formula was not used, since the launch and landing heights are different.

### Uniform circular motion

When a particle moves along a circular path with constant speed, its motion is called uniform circular motion. Although the speed is constant, the direction of velocity continuously changes. The velocity is tangential to the circle at every point.

Consider a particle moving in a circle of radius $r$. The angular displacement $\theta$ is the angle swept out by the radius vector, measured in radians. If the arc length travelled is $s$, then $s=r\theta$.

The angular speed is $\omega=d\theta/dt$, measured in $\mathrm{rad\,s^{-1}}$. Differentiating $s=r\theta$ with respect to time, keeping $r$ constant, gives

$$
\boxed{v=r\omega}. \tag{40}
$$

The time for one complete revolution is the period $T$, and the number of revolutions per unit time is the frequency $f$.

$$
\boxed{f=\frac1T,\qquad \omega=\frac{2\pi}{T}=2\pi f}. \tag{41}
$$

### Centripetal acceleration

We shall derive the acceleration of a particle in uniform circular motion. Consider its positions at two nearby instants, separated by time $\Delta t$. The angle between the two radius vectors is $\Delta\theta$. Since the velocities are perpendicular to the corresponding radii, the angle between the velocity vectors is also $\Delta\theta$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 222" width="450" style="max-width:100%;height:auto" role="img" aria-label="Uniform circular motion. At nearby positions, the velocities have equal magnitudes but different directions. The change Δv points inward in the limit of a vanishing time interval." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><circle cx="105" cy="121" r="68" /><circle cx="105" cy="121" r="2.5" fill="currentColor"/><text x="92" y="137" fill="currentColor" stroke="none" >O</text><line x1="105" y1="121" x2="165.58844364480902" y2="151.87135398228918" /><line x1="105" y1="121" x2="165.58844364480902" y2="90.12864601771082" /><text x="128" y="149" fill="currentColor" stroke="none" >r</text><path d="M 127.2751631047092 132.34976249348867 A 25 25 0 0 0 127.2751631047092 109.65023750651133" /><text x="136" y="125" fill="currentColor" stroke="none" >Δθ</text><circle cx="165.58844364480902" cy="151.87135398228918" r="3" fill="currentColor"/><line x1="165.58844364480902" y1="151.87135398228918" x2="189.19594963126545" y2="105.53901472449405" stroke-width="2"/><polygon points="189.20,105.54 189.03,113.54 182.83,110.38" fill="currentColor" stroke="none"/><text x="173.58844364480902" y="164.87135398228918" fill="currentColor" stroke="none" >P1</text><text x="193.19594963126545" y="98.53901472449405" fill="currentColor" stroke="none" >v1</text><circle cx="165.58844364480902" cy="90.12864601771082" r="3" fill="currentColor"/><line x1="165.58844364480902" y1="90.12864601771082" x2="141.9809376583526" y2="43.79630675991569" stroke-width="2"/><polygon points="141.98,43.80 148.35,48.63 142.15,51.79" fill="currentColor" stroke="none"/><text x="173.58844364480902" y="103.12864601771082" fill="currentColor" stroke="none" >P2</text><text x="145.9809376583526" y="36.79630675991569" fill="currentColor" stroke="none" >v2</text><text x="335" y="26" fill="currentColor" stroke="none" text-anchor="middle">Velocity vectors</text><line x1="335" y1="188" x2="380.3990499739547" y2="98.89934758116321" stroke-width="2"/><polygon points="380.40,98.90 380.23,106.90 374.03,103.74" fill="currentColor" stroke="none"/><line x1="335" y1="188" x2="289.6009500260453" y2="98.89934758116321" stroke-width="2"/><polygon points="289.60,98.90 295.97,103.74 289.77,106.90" fill="currentColor" stroke="none"/><line x1="380.3990499739547" y1="98.89934758116321" x2="289.6009500260453" y2="98.89934758116321" stroke-width="2"/><polygon points="289.60,98.90 296.80,95.42 296.80,102.38" fill="currentColor" stroke="none"/><text x="387.3990499739547" y="95.89934758116321" fill="currentColor" stroke="none" >v₁</text><text x="267.6009500260453" y="95.89934758116321" fill="currentColor" stroke="none" >v₂</text><text x="335" y="86.89934758116321" fill="currentColor" stroke="none" text-anchor="middle">Δv</text><path d="M 325.92019000520907 170.17986951623266 A 20 20 0 0 1 344.07980999479093 170.17986951623266" /><text x="335" y="158" fill="currentColor" stroke="none" text-anchor="middle">Δθ</text></svg>
<figcaption>Fig. 7. Uniform circular motion. At nearby positions, the velocities have equal magnitudes but different directions. The change Δv points inward in the limit of a vanishing time interval.</figcaption>
</figure>

The two velocity vectors have equal magnitude $v$. The magnitude of their difference is

$$
|\Delta\mathbf v|=2v\sin\left(\frac{\Delta\theta}{2}\right).
$$

For a small angular displacement in radians, $\sin(\Delta\theta/2)\simeq\Delta\theta/2$. Hence,

$$
|\Delta\mathbf v|\simeq v\Delta\theta.
$$

The magnitude of the instantaneous acceleration is

$$
\begin{aligned}a_c&=\lim_{\Delta t\to0}\frac{|\Delta\mathbf v|}{\Delta t}\\&=v\lim_{\Delta t\to0}\frac{\Delta\theta}{\Delta t}\\&=v\omega.\end{aligned}
$$

Since $\omega=v/r$,

$$
\boxed{a_c=\frac{v^2}{r}=r\omega^2}. \tag{42}
$$

As the time interval approaches zero, the direction of the change in velocity approaches the direction towards the centre of the circle. This inward acceleration is called centripetal acceleration. It is perpendicular to the velocity and therefore changes the direction of velocity without changing its magnitude.

If $\hat{\mathbf r}$ is the outward radial unit vector, the acceleration vector in uniform circular motion is $\mathbf a=-v^2\hat{\mathbf r}/r$. For nonuniform circular motion, a tangential acceleration also exists when the speed changes; the inward acceleration component remains $v^2/r$.

**Example.** A particle moves uniformly in a circle of radius 0.50 m with a speed of $4\,\mathrm{m\,s^{-1}}$. Find its angular speed, period and centripetal acceleration.

$$
\omega=\frac vr=\frac4{0.50}=8\,\mathrm{rad\,s^{-1}}.
$$

$$
T=\frac{2\pi}{\omega}=\frac{2\pi}{8}=0.785\,\mathrm s.
$$

$$
a_c=\frac{v^2}{r}=\frac{16}{0.50}=32\,\mathrm{m\,s^{-2}}.
$$

The acceleration is directed towards the centre.

### Relative velocity

The description of motion depends on the observer's reference frame. For example, a passenger sitting inside a moving bus is at rest relative to the bus but moves relative to an observer on the road.

Consider two objects A and B. Let their position vectors, measured relative to the same reference frame O, be $\mathbf r_{A/O}$ and $\mathbf r_{B/O}$. The position of A relative to B is

$$
\mathbf r_{A/B}=\mathbf r_{A/O}-\mathbf r_{B/O}.
$$

Differentiating with respect to time in ordinary nonrelativistic mechanics, for axes that do not rotate relative to one another, we get

$$
\boxed{\mathbf v_{A/B}=\mathbf v_{A/O}-\mathbf v_{B/O}}. \tag{43}
$$

Thus, the velocity of A relative to B is the difference between their velocities measured in the same frame. Equivalently,

$$
\boxed{\mathbf v_{A/O}=\mathbf v_{A/B}+\mathbf v_{B/O}}. \tag{44}
$$

The relative velocity is a vector, and its components must be added or subtracted with the proper signs.

**Example 1.** Two cars move east with speeds 20 and $15\,\mathrm{m\,s^{-1}}$. The velocity of the first car relative to the second is $20-15=5\,\mathrm{m\,s^{-1}}$ east. If the second car moves west at $15\,\mathrm{m\,s^{-1}}$, the relative velocity becomes $20-(-15)=35\,\mathrm{m\,s^{-1}}$ east.

**Example 2.** A swimmer crosses a river of width 60 m with a velocity of $2\,\mathrm{m\,s^{-1}}$ relative to the water, directed perpendicular to the bank. The river flows at $1.5\,\mathrm{m\,s^{-1}}$ downstream. Find the swimmer's velocity relative to the bank, crossing time and downstream drift.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 240" width="430" style="max-width:100%;height:auto" role="img" aria-label="Velocity addition for a swimmer crossing a river: the velocity relative to the bank is the vector sum of the swimming velocity relative to water and the current velocity." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="25" y1="35" x2="405" y2="35" stroke-width="2"/><line x1="25" y1="205" x2="405" y2="205" stroke-width="2"/><text x="28" y="25" fill="currentColor" stroke="none" >Opposite bank</text><text x="28" y="225" fill="currentColor" stroke="none" >Starting bank</text><text x="285" y="61" fill="currentColor" stroke="none" >Current</text><line x1="286" y1="72" x2="376" y2="72" /><polygon points="376.00,72.00 368.80,75.48 368.80,68.52" fill="currentColor" stroke="none"/><text x="286" y="91" fill="currentColor" stroke="none" >1.5 m/s</text><line x1="96" y1="188" x2="96" y2="68" stroke-width="2"/><polygon points="96.00,68.00 99.48,75.20 92.52,75.20" fill="currentColor" stroke="none"/><line x1="96" y1="68" x2="186" y2="68" stroke-width="2"/><polygon points="186.00,68.00 178.80,71.48 178.80,64.52" fill="currentColor" stroke="none"/><line x1="96" y1="188" x2="186" y2="68" stroke-width="2.4"/><polygon points="186.00,68.00 184.46,75.85 178.89,71.68" fill="currentColor" stroke="none"/><text x="39" y="132" fill="currentColor" stroke="none" >2 m/s</text><text x="114" y="57" fill="currentColor" stroke="none" >1.5 m/s</text><text x="161" y="142" fill="currentColor" stroke="none" >2.5 m/s</text><text x="102" y="183" fill="currentColor" stroke="none" >Swimmer</text><circle cx="96" cy="188" r="3" fill="currentColor"/></svg>
<figcaption>Fig. 8. Velocity addition for a swimmer crossing a river: the velocity relative to the bank is the vector sum of the swimming velocity relative to water and the current velocity.</figcaption>
</figure>

Choose $x$ downstream and $y$ perpendicular to the banks. The velocity of the swimmer relative to the bank is the sum of the swimmer's velocity relative to water and the water's velocity relative to the bank.

$$
\mathbf v=(1.5\hat{\mathbf i}+2\hat{\mathbf j})\,\mathrm{m\,s^{-1}}.
$$

The magnitude of the resultant velocity is $\sqrt{1.5^2+2^2}=2.5\,\mathrm{m\,s^{-1}}$. The crossing time depends on the component perpendicular to the banks:

$$
t=\frac{60}{2}=30\,\mathrm s.
$$

The downstream drift is $1.5(30)=45\,\mathrm m$.

## Questions

### Short Answer Questions (2 Marks)

1. What is a physical model? Give an example.
2. Distinguish between base and derived units with examples.
3. State the SI units of length, mass, time and temperature.
4. Express $90\,\mathrm{km\,h^{-1}}$ in SI units.
5. What is dimensional consistency?
6. Distinguish between accuracy and precision.
7. Define absolute and relative uncertainty.
8. Calculate the percentage uncertainty in $(50.0\pm0.2)\,\mathrm{cm}$.
9. State the number of significant figures in 0.00450 and 2.030.
10. Explain the rule for significant figures in multiplication.
11. What is an order-of-magnitude estimate?
12. Distinguish between scalars and vectors with examples.
13. State the triangle law of vector addition.
14. State the parallelogram law of vector addition.
15. Define a unit vector. Find the unit vector along $3\hat{\mathbf i}+4\hat{\mathbf j}$.
16. Write the rectangular components of a vector of magnitude $A$ making an angle $\theta$ with the positive $x$-axis.
17. Define the scalar product of two vectors.
18. Define the vector product of two vectors and explain its direction.
19. Under what conditions are the dot product and the cross product zero for nonzero vectors?
20. Find the scalar product of $2\hat{\mathbf i}+\hat{\mathbf j}$ and $3\hat{\mathbf i}-2\hat{\mathbf j}$.
21. Distinguish between distance and displacement.
22. Define average speed and average velocity.
23. Define instantaneous velocity.
24. Explain the significance of the slope of a position-time graph.
25. Define instantaneous acceleration and give its SI unit.
26. Does negative acceleration always mean decreasing speed? Explain.
27. What information is obtained from the slope and signed area of a velocity-time graph?
28. State the three equations of motion for constant acceleration.
29. Define free fall. What is the direction of acceleration of a freely falling body?
30. What are the velocity and acceleration of a vertically projected body at its highest point?
31. A body starts from rest and accelerates uniformly at $3\,\mathrm{m\,s^{-2}}$ for 4 s. Find its final velocity.
32. Write velocity and position as integrals of acceleration and velocity, respectively, including initial conditions.
33. Write the Cartesian expression for a position vector.
34. Express velocity and acceleration vectors in terms of the position vector.
35. Can a particle have acceleration when its speed is constant? Give an example.
36. Define a projectile. State the horizontal and vertical acceleration components.
37. Write the equations for horizontal and vertical positions of a projectile launched from the origin.
38. Why is the trajectory of an ideal oblique projectile parabolic?
39. Write the expressions for maximum height and time of flight for a projectile returning to its launch height.
40. Write the range formula for a projectile returning to its launch height. At what angle is the range maximum?
41. Define angular speed, period and frequency.
42. Obtain the relation between linear speed and angular speed in circular motion.
43. Define centripetal acceleration. State its magnitude and direction in uniform circular motion.
44. A particle moves in a circle of radius 2 m with a speed of $6\,\mathrm{m\,s^{-1}}$. Calculate the centripetal acceleration.
45. Define relative velocity and write its vector expression.
46. Two trains move in opposite directions at speeds of 15 and $25\,\mathrm{m\,s^{-1}}$. Find their relative speed.

### Short Essay Questions (6 Marks)

1. Explain the nature of physics, the use of physical models and the steps involved in solving a physics problem.
2. Explain SI base and derived units, dimensional consistency and unit conversion with examples.
3. Explain measurement uncertainty, accuracy and precision. Distinguish absolute, relative and percentage uncertainty with an example.
4. Explain the rules for counting significant figures and rounding results of arithmetic operations with examples.
5. Explain estimates and orders of magnitude. Estimate the number of seconds in a day and in a year.
6. State and explain the triangle and parallelogram laws of vector addition. Obtain the magnitude and direction of the resultant of two vectors.
7. Explain vector components and unit vectors. Show how vectors can be added using their Cartesian components.
8. Define the scalar and vector products. Explain their geometric meanings, properties and physical applications.
9. For $\mathbf A=2\hat{\mathbf i}+3\hat{\mathbf j}-\hat{\mathbf k}$ and $\mathbf B=\hat{\mathbf i}-2\hat{\mathbf j}+4\hat{\mathbf k}$, calculate the sum, dot product and cross product.
10. Explain average and instantaneous velocity using a position-time graph. Distinguish velocity from speed.
11. Explain average and instantaneous acceleration and the physical interpretation of velocity-time graphs.
12. Derive the three equations of motion for constant acceleration.
13. A car moving at $10\,\mathrm{m\,s^{-1}}$ accelerates uniformly at $2\,\mathrm{m\,s^{-2}}$ for 8 s. Find its final velocity and displacement. It then brakes uniformly to rest in 5 s; find its braking acceleration and distance.
14. Obtain the equations of motion of a freely falling body and explain the motion of a body projected vertically upwards.
15. A ball is thrown vertically upwards at $19.6\,\mathrm{m\,s^{-1}}$. Calculate its time to maximum height, maximum height and time to return to the point of projection.
16. Obtain velocity and position by integrating acceleration and velocity, respectively, with appropriate initial conditions.
17. A particle has acceleration $a=4t$ in SI units. Its initial velocity is $3\,\mathrm{m\,s^{-1}}$ and initial position is 2 m. Find its velocity and position at $t=3\,\mathrm s$.
18. Explain the position, velocity and acceleration vectors of a particle moving in three dimensions. Obtain the component expressions.
19. Given $\mathbf r=(2t^2\hat{\mathbf i}+3t\hat{\mathbf j}+t^3\hat{\mathbf k})\,\mathrm m$ with $t$ measured in seconds, find velocity, speed and acceleration at $t=2\,\mathrm s$.
20. Obtain the horizontal and vertical equations of projectile motion and show that the trajectory is a parabola.
21. Derive the time of flight, maximum height and horizontal range of a projectile landing at the initial height.
22. A ball is projected at $25\,\mathrm{m\,s^{-1}}$ at an angle of $40^\circ$ above the horizontal. Calculate its time of flight, maximum height and range when it returns to its initial height.
23. A stone is projected horizontally at $12\,\mathrm{m\,s^{-1}}$ from a height of 20 m. Calculate the time to reach the ground, horizontal distance and vertical velocity just before impact.
24. Explain uniform circular motion and derive the expression for centripetal acceleration using a suitable vector diagram.
25. A body moves uniformly in a circle of radius 0.8 m and completes 5 revolutions in 10 s. Calculate its frequency, period, angular speed, linear speed and centripetal acceleration.
26. Explain relative velocity and obtain its vector expression using position vectors.
27. A boat moves at $4\,\mathrm{m\,s^{-1}}$ relative to water perpendicular to the bank of a 100 m wide river. The current flows downstream at $3\,\mathrm{m\,s^{-1}}$. Calculate the resultant speed relative to the bank, crossing time and downstream drift.

### Essay Questions (12 Marks)

1. (a) Explain SI units, unit conversion and dimensional consistency. (b) Explain uncertainty and significant figures in physical measurements, with worked examples.
2. (a) Explain vector addition by the triangle, parallelogram and component methods. (b) Define scalar and vector products and discuss their important properties and applications.
3. (a) Define displacement, average and instantaneous velocity, and acceleration. Explain position-time and velocity-time graphs. (b) Derive the three equations of motion with constant acceleration.
4. (a) Explain free fall and vertical projection under gravity. (b) Derive the general expressions for velocity and position by integration. Apply them to a particle with $a=2t$, $v(0)=1\,\mathrm{m\,s^{-1}}$ and $x(0)=0$ in SI units.
5. (a) Explain position, velocity and acceleration vectors, giving their Cartesian component forms. (b) Obtain the equation of the trajectory of a projectile and derive its time of flight, maximum height and range for equal launch and landing heights.
6. (a) Derive the expression for centripetal acceleration in uniform circular motion. (b) Explain relative velocity using a river-crossing example, obtaining the crossing time and drift for a river of width 80 m, swimming speed 2 m/s perpendicular to the banks and current speed 1 m/s.
7. A ball is projected with a speed of $30\,\mathrm{m\,s^{-1}}$ at an angle of $45^\circ$ to the horizontal and returns to its initial height. (a) Derive the equations for its velocity and position components. (b) Calculate its time of flight, maximum height, range and velocity at the highest point.
