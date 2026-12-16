---
course: Foundations of Physics
module: 2
title: Newton's Laws of Motion and Energy
---

# Module 2: Newton's Laws of Motion and Energy

Kinematics describes the motion of a body without considering its cause. Dynamics deals with the relationship between the motion of a body and the forces acting on it. Newton's laws of motion provide the foundation of classical dynamics. In many problems, the motion can also be studied using the concepts of work and energy. The energy method is particularly useful when a force varies with position.

## 2.1 Newton's Laws of Motion and its Applications

## 2.1.1 Force and interactions, Newton's first and second laws

### Force and interactions

A force is a push or pull arising from an interaction between bodies. A force can change the velocity of a body or deform it. Force is a vector quantity, having both magnitude and direction. Its SI unit is newton (N).

Forces may be classified as contact forces and noncontact forces. A contact force acts when bodies are in physical contact. Examples are the normal reaction of a surface, friction and the tension in a stretched string. A noncontact force can act even when the bodies are separated. Gravitational and electrostatic forces are examples.

When several forces act on a body, their vector sum is called the resultant force or net force.

$$
\boxed{\mathbf F_{\mathrm{net}}=\sum_i\mathbf F_i}\tag{1}
$$

The effect of several forces on the translational motion of a body is determined by their resultant, not by the sum of their magnitudes. Two forces of equal magnitude acting in opposite directions have zero resultant.

### Newton's first law of motion

Newton's first law states that a body continues in its state of rest or of uniform motion along a straight line unless acted upon by a nonzero resultant external force.

Thus, if the net external force is zero,

$$
\boxed{\mathbf F_{\mathrm{net}}=0\quad\Rightarrow\quad\mathbf v=\text{constant}}\tag{2}
$$

A body at rest is a special case of constant velocity, with $\mathbf v=0$. A moving body does not require a net force to maintain its uniform motion. A net force is required to change its velocity.

The tendency of a body to resist a change in its state of rest or uniform motion is called **inertia**. Newton's first law is therefore also called the law of inertia. Mass is a measure of the inertia of a body. A more massive body requires a greater force to produce the same acceleration.

When a bus starts suddenly, a standing passenger tends to fall backwards because the upper part of the body tends to remain at rest while the feet move with the bus. When the bus stops suddenly, the passenger tends to move forwards because the body tends to retain its velocity.

### Inertial frames of reference

A frame of reference is a coordinate system, together with a means of measuring time, relative to which motion is described. A frame in which Newton's first law holds is called an inertial frame of reference. A frame moving with constant velocity relative to an inertial frame is also inertial.

An accelerating or rotating frame is generally noninertial. For example, the frame attached to an accelerating bus is noninertial. For most ordinary laboratory problems, a frame fixed to the Earth's surface can be treated approximately as inertial.

Newton's laws are applied in inertial frames throughout this module.

### Newton's second law of motion

Linear momentum is the product of the mass and velocity of a body.

$$
\boxed{\mathbf p=m\mathbf v}\tag{3}
$$

The SI unit of momentum is $\mathrm{kg\,m\,s^{-1}}$.

Newton's second law states that the resultant external force acting on a body is equal to the time rate of change of its momentum and acts in the direction of that change.

$$
\boxed{\sum\mathbf F=\frac{d\mathbf p}{dt}}\tag{4}
$$

For a body of constant mass $m$,

$$
\sum\mathbf F=\frac{d}{dt}(m\mathbf v)
$$

Since the mass is constant,

$$
\sum\mathbf F=m\frac{d\mathbf v}{dt}
$$

But acceleration is $\mathbf a=d\mathbf v/dt$. Therefore,

$$
\boxed{\sum\mathbf F=m\mathbf a}\tag{5}
$$

This is the familiar form of Newton's second law for a body of constant mass. It shows that acceleration is directly proportional to the net force and inversely proportional to mass. The acceleration is along the net force, not necessarily along the velocity.

In SI units, a force of one newton produces an acceleration of $1\,\mathrm{m\,s^{-2}}$ in a body of mass $1\,\mathrm{kg}$.

$$
1\,\mathrm N=1\,\mathrm{kg\,m\,s^{-2}}
$$

Since force and acceleration are vectors, Newton's second law can be applied separately along perpendicular coordinate axes:

$$
\boxed{\sum F_x=ma_x,\quad\sum F_y=ma_y,\quad\sum F_z=ma_z}\tag{6}
$$

**Worked example 1.** A body of mass $4\,\mathrm{kg}$ is acted upon by a force of $18\,\mathrm N$ towards the east and a force of $6\,\mathrm N$ towards the west. Find its acceleration.

Take east as the positive direction. The net force is $18-6=12\,\mathrm N$.

$$
a=\frac{F_{\mathrm{net}}}{m}=\frac{12}{4}=3\,\mathrm{m\,s^{-2}}.
$$

The acceleration is $3\,\mathrm{m\,s^{-2}}$ towards the east.

**Worked example 2.** Two mutually perpendicular forces of $6\,\mathrm N$ and $8\,\mathrm N$ act on a body of mass $2\,\mathrm{kg}$. Find the magnitude of its acceleration.

The resultant force has magnitude

$$
F=\sqrt{6^2+8^2}=10\,\mathrm N.
$$

Hence,

$$
a=\frac{10}{2}=5\,\mathrm{m\,s^{-2}}.
$$

The acceleration is along the resultant force, making an angle $\tan^{-1}(8/6)=53.1^\circ$ with the $6\,\mathrm N$ force, towards the $8\,\mathrm N$ force.

## 2.1.2 Mass and weight, Newton's third law and free-body diagrams

### Mass and weight

Mass is a measure of the inertia of a body. It is a scalar quantity and its SI unit is kilogram (kg). The mass of a body does not change merely because it is moved from one place to another.

Weight is the gravitational force acting on a body. Near the Earth's surface, if $\mathbf g$ denotes the acceleration due to gravity, the weight is

$$
\boxed{\mathbf W=m\mathbf g}\tag{7}
$$

Its magnitude is $W=mg$, where $g\simeq9.8\,\mathrm{m\,s^{-2}}$ near the Earth's surface. Weight acts vertically downwards at a given location. It is measured in newtons. The weight of a body changes when the local gravitational acceleration changes.

| Mass | Weight |
|---|---|
| Measure of inertia. | Gravitational force on a body. |
| Scalar. | Vector. |
| SI unit: kg. | SI unit: N. |
| Independent of local gravity. | Depends on local gravity. |

**Worked example.** A person has mass $60\,\mathrm{kg}$. Find the person's weight on the Earth and on the Moon, where $g=1.62\,\mathrm{m\,s^{-2}}$.

On Earth, $W=60(9.8)=588\,\mathrm N$. On the Moon, $W=60(1.62)=97.2\,\mathrm N$. The person's mass is $60\,\mathrm{kg}$ at both locations.

### Newton's third law of motion

Newton's third law states that when one body exerts a force on a second body, the second body simultaneously exerts a force of equal magnitude and opposite direction on the first body.

If $\mathbf F_{AB}$ is the force exerted by body A on body B and $\mathbf F_{BA}$ is the force exerted by body B on body A, then

$$
\boxed{\mathbf F_{AB}=-\mathbf F_{BA}}\tag{8}
$$

These forces are called an action–reaction pair. Either force may be called the action and the other the reaction. They arise from the same interaction and act on different bodies. Hence, they cannot cancel each other in the equation of motion of either body separately.

When a person pushes the ground backwards while walking, the ground exerts a forward force on the person. When a swimmer pushes water backwards, the water pushes the swimmer forwards. These are examples of Newton's third law.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 190" width="420" style="max-width:100%;height:auto" role="img" aria-label="Newton’s third law: the two forces are equal and opposite but act on different bodies." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><rect x="52" y="78" width="96" height="70" fill="currentColor" fill-opacity=".06"/><rect x="272" y="78" width="96" height="70" fill="currentColor" fill-opacity=".06"/><text x="100" y="119" fill="currentColor" stroke="none" text-anchor="middle">A</text><text x="320" y="119" fill="currentColor" stroke="none" text-anchor="middle">B</text><line x1="100" y1="78" x2="190" y2="78" stroke-width="2"/><polygon points="190.00,78.00 182.80,81.48 182.80,74.52" fill="currentColor" stroke="none"/><line x1="320" y1="148" x2="230" y2="148" stroke-width="2"/><polygon points="230.00,148.00 237.20,144.52 237.20,151.48" fill="currentColor" stroke="none"/><text x="147" y="65" fill="currentColor" stroke="none" text-anchor="middle">F on A by B</text><text x="274" y="171" fill="currentColor" stroke="none" text-anchor="middle">F on B by A</text><line x1="148" y1="113" x2="272" y2="113" stroke-dasharray="4 4"/><text x="210" y="102" fill="currentColor" stroke="none" text-anchor="middle">Interaction</text></svg>
<figcaption>Fig. 1. Newton’s third law: the two forces are equal and opposite but act on different bodies.</figcaption>
</figure>

A common mistake is to identify the weight of a book on a table and the upward normal force of the table as an action–reaction pair. Both forces act on the book. They may balance each other, but they arise from different interactions. The reaction to the weight of the book is the gravitational force exerted by the book on the Earth. The reaction to the normal force on the book is the contact force exerted by the book on the table.

### Normal reaction and tension

When a body presses against a surface, the surface exerts a contact force perpendicular to the surface. This perpendicular component is called the **normal reaction**, denoted by $N$. Its magnitude is determined by the equation of motion perpendicular to the surface. It need not always equal the weight of the body.

A taut string pulls the body attached to it along the string and away from the body. This pulling force is called tension, denoted by $T$. A light string means that its mass is negligible. An inextensible string has constant length. For an ideal light string passing over a smooth, light pulley, the tension is the same throughout the string. A fixed ideal pulley changes the direction of tension without changing its magnitude.

### Free-body diagrams

A free-body diagram is a simplified diagram of an isolated body showing all the external forces acting on it. It is one of the most useful tools for solving problems using Newton's laws.

First select the body to be studied and imagine it separated from the surroundings. Represent the body by a small box or a point. Draw arrows for every external force acting on it and label them. Choose convenient coordinate axes and resolve the forces into components if necessary. Then apply Newton's second law along each axis.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 230" width="440" style="max-width:100%;height:auto" role="img" aria-label="A block pulled on a smooth table and its free-body diagram. Only forces acting on the block are shown." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><text x="103" y="22" fill="currentColor" stroke="none" text-anchor="middle">Physical arrangement</text><line x1="15" y1="149" x2="191" y2="149" stroke-width="2"/><rect x="69.0" y="111.0" width="62" height="38" fill="currentColor" fill-opacity=".07"/><line x1="131" y1="130" x2="185" y2="130" stroke-width="2"/><polygon points="185.00,130.00 177.80,133.48 177.80,126.52" fill="currentColor" stroke="none"/><text x="166" y="117" fill="currentColor" stroke="none" >F</text><text x="100" y="136" fill="currentColor" stroke="none" text-anchor="middle">m</text><text x="326" y="22" fill="currentColor" stroke="none" text-anchor="middle">Free-body diagram</text><rect x="289.0" y="111.0" width="62" height="38" fill="currentColor" fill-opacity=".07"/><line x1="320" y1="130" x2="320" y2="48" stroke-width="2"/><polygon points="320.00,48.00 323.48,55.20 316.52,55.20" fill="currentColor" stroke="none"/><text x="330" y="51" fill="currentColor" stroke="none" >N</text><line x1="320" y1="130" x2="320" y2="210" stroke-width="2"/><polygon points="320.00,210.00 316.52,202.80 323.48,202.80" fill="currentColor" stroke="none"/><text x="330" y="210" fill="currentColor" stroke="none" >mg</text><line x1="320" y1="130" x2="410" y2="130" stroke-width="2"/><polygon points="410.00,130.00 402.80,133.48 402.80,126.52" fill="currentColor" stroke="none"/><text x="403" y="119" fill="currentColor" stroke="none" >F</text><circle cx="320" cy="130" r="2.8" fill="currentColor"/></svg>
<figcaption>Fig. 2. A block pulled on a smooth table and its free-body diagram. Only forces acting on the block are shown.</figcaption>
</figure>

For example, consider a block on a smooth horizontal table pulled by a horizontal force $F$. The forces acting on the block are its weight $mg$, the normal reaction $N$ and the pulling force $F$. Since the block does not accelerate vertically,

$$
N-mg=0.
$$

Along the horizontal direction,

$$
F=ma.
$$

Do not include the force exerted by the block on the table in the free-body diagram of the block. That force acts on the table. Similarly, acceleration and velocity are not forces, and should not be included as forces in a free-body diagram.

## 2.1.3 Applications of Newton's laws

### Equilibrium of a particle

A particle is in translational equilibrium when its acceleration is zero. It may be at rest or moving with constant velocity. The condition is

$$
\boxed{\sum\mathbf F=0}\tag{9}
$$

For forces in a plane, this gives

$$
\sum F_x=0,\qquad \sum F_y=0.
$$

These equations determine the unknown forces in equilibrium problems. In the following applications, strings and pulleys are assumed ideal unless otherwise stated. Surfaces are assumed smooth until friction is introduced.

### A body suspended by two strings

Consider a body of mass $m$ held at rest by two strings. The left string makes an angle $\theta_1$ with the horizontal and the right string makes an angle $\theta_2$ with the horizontal. Their tensions are $T_1$ and $T_2$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 250" width="420" style="max-width:100%;height:auto" role="img" aria-label="A suspended body. The tensions and weight balance; the angles are measured from the horizontal. Forces are shown at the idealised suspension point." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="32" y1="38" x2="388" y2="38" stroke-width="2"/><line x1="72" y1="38" x2="210" y2="154" /><line x1="210" y1="154" x2="285" y2="38" /><rect x="182.5" y="164.0" width="55" height="42" fill="currentColor" fill-opacity=".07"/><line x1="210" y1="154" x2="210" y2="164" /><line x1="210" y1="154" x2="128" y2="85" stroke-width="2"/><polygon points="128.00,85.00 135.75,86.98 131.27,92.30" fill="currentColor" stroke="none"/><line x1="210" y1="154" x2="256" y2="83" stroke-width="2"/><polygon points="256.00,83.00 255.00,90.94 249.16,87.15" fill="currentColor" stroke="none"/><line x1="210" y1="154" x2="210" y2="232" stroke-width="2"/><polygon points="210.00,232.00 206.52,224.80 213.48,224.80" fill="currentColor" stroke="none"/><text x="221" y="229" fill="currentColor" stroke="none" >mg</text><line x1="100" y1="154" x2="319" y2="154" stroke-dasharray="4 3"/><text x="120" y="79" fill="currentColor" stroke="none" >T₁</text><text x="266" y="86" fill="currentColor" stroke="none" >T₂</text><text x="150" y="145" fill="currentColor" stroke="none" >θ₁</text><text x="251" y="145" fill="currentColor" stroke="none" >θ₂</text><text x="210" y="191" fill="currentColor" stroke="none" text-anchor="middle">m</text></svg>
<figcaption>Fig. 3. A suspended body. The tensions and weight balance; the angles are measured from the horizontal. Forces are shown at the idealised suspension point.</figcaption>
</figure>

Choose the positive $x$-axis to the right and the positive $y$-axis upwards. Resolving the tensions, the horizontal components are $-T_1\cos\theta_1$ and $T_2\cos\theta_2$. The vertical components are $T_1\sin\theta_1$ and $T_2\sin\theta_2$. The weight acts downwards.

Since the body is at rest,

$$
\boxed{T_1\cos\theta_1=T_2\cos\theta_2}\tag{10}
$$

and

$$
\boxed{T_1\sin\theta_1+T_2\sin\theta_2=mg}\tag{11}
$$

For equal angles $\theta_1=\theta_2=\theta$, symmetry gives $T_1=T_2=T$. The vertical equation becomes

$$
2T\sin\theta=mg.
$$

Therefore,

$$
\boxed{T=\frac{mg}{2\sin\theta}}\tag{12}
$$

The tension becomes large if the strings are nearly horizontal, because only a small fraction of each tension acts vertically to support the weight.

**Worked example.** A lamp of weight $100\,\mathrm N$ is supported by two strings making angles of $30^\circ$ and $60^\circ$ with the horizontal. Calculate their tensions.

From horizontal equilibrium,

$$
T_1\cos30^\circ=T_2\cos60^\circ.
$$

Thus, $T_2=\sqrt3T_1$. From vertical equilibrium,

$$
\frac{T_1}{2}+\frac{\sqrt3T_2}{2}=100.
$$

Substituting,

$$
\frac{T_1}{2}+\frac{3T_1}{2}=100.
$$

Hence, $T_1=50\,\mathrm N$ and $T_2=50\sqrt3=86.6\,\mathrm N$.

### A block pulled along a smooth horizontal surface

Consider a block of mass $m$ on a smooth horizontal table, pulled by a force $F$ making an angle $\theta$ above the horizontal. The components of the pulling force are $F\cos\theta$ horizontally and $F\sin\theta$ vertically upwards.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 250" width="420" style="max-width:100%;height:auto" role="img" aria-label="For a pull inclined above the horizontal, the vertical component reduces the normal reaction." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="32" y1="161" x2="378" y2="161" stroke-width="2"/><rect x="154.0" y="123.0" width="62" height="38" fill="currentColor" fill-opacity=".07"/><line x1="185" y1="142" x2="185" y2="43" stroke-width="2"/><polygon points="185.00,43.00 188.48,50.20 181.52,50.20" fill="currentColor" stroke="none"/><text x="196" y="48" fill="currentColor" stroke="none" >N</text><line x1="185" y1="142" x2="185" y2="234" stroke-width="2"/><polygon points="185.00,234.00 181.52,226.80 188.48,226.80" fill="currentColor" stroke="none"/><text x="198" y="233" fill="currentColor" stroke="none" >mg</text><line x1="185" y1="142" x2="302" y2="74" stroke-width="2"/><polygon points="302.00,74.00 297.52,80.63 294.02,74.61" fill="currentColor" stroke="none"/><text x="310" y="74" fill="currentColor" stroke="none" >F</text><line x1="185" y1="142" x2="318" y2="142" stroke-dasharray="4 3"/><path d="M 222 142 A 37 37 0 0 0 217 123.5" /><text x="230" y="133" fill="currentColor" stroke="none" >θ</text><line x1="302" y1="74" x2="302" y2="142" stroke-dasharray="4 3"/><text x="303" y="112" fill="currentColor" stroke="none" >F sin θ</text><text x="233" y="157" fill="currentColor" stroke="none" >F cos θ</text></svg>
<figcaption>Fig. 4. For a pull inclined above the horizontal, the vertical component reduces the normal reaction.</figcaption>
</figure>

If the block remains in contact with the surface, its vertical acceleration is zero. Therefore,

$$
N+F\sin\theta-mg=0.
$$

Hence,

$$
\boxed{N=mg-F\sin\theta}\tag{13}
$$

Along the horizontal direction,

$$
F\cos\theta=ma.
$$

Therefore,

$$
\boxed{a=\frac{F\cos\theta}{m}}\tag{14}
$$

An upward component of the pulling force reduces the normal reaction. These results apply while $N\geq0$ and contact is maintained. If the block loses contact, the vertical equation must be changed.

**Worked example.** A force of $20\,\mathrm N$ acts at $30^\circ$ above the horizontal on a block of mass $5\,\mathrm{kg}$ resting on a smooth table. Find the acceleration and normal reaction.

$$
a=\frac{20\cos30^\circ}{5}=3.46\,\mathrm{m\,s^{-2}}.
$$

$$
N=5(9.8)-20\sin30^\circ=39\,\mathrm N.
$$

### Motion of a body on a smooth inclined plane

Consider a block of mass $m$ placed on a smooth plane inclined at an angle $\theta$ to the horizontal. The block is free to slide down the plane. The forces acting on it are its weight $mg$ and normal reaction $N$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 275" width="430" style="max-width:100%;height:auto" role="img" aria-label="Smooth inclined plane. The weight is resolved along and perpendicular to the plane (dashed components)." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><path d="M 35 249.90 L 366 58.80 L 366 249.90 Z" /><rect x="190" y="101" width="60" height="38" transform="rotate(-30 220 120)" fill="currentColor" fill-opacity=".07"/><line x1="220" y1="120" x2="171" y2="35.129999999999995" stroke-width="2"/><polygon points="171.00,35.13 177.62,39.63 171.59,43.11" fill="currentColor" stroke="none"/><text x="153" y="32" fill="currentColor" stroke="none" >N</text><line x1="220" y1="120" x2="220" y2="216" stroke-width="2"/><polygon points="220.00,216.00 216.52,208.80 223.48,208.80" fill="currentColor" stroke="none"/><text x="228" y="224" fill="currentColor" stroke="none" >mg</text><line x1="220" y1="120" x2="178.43078061834694" y2="144.0" stroke-dasharray="4 3"/><polygon points="178.43,144.00 182.93,137.38 186.41,143.41" fill="currentColor" stroke="none"/><line x1="220" y1="120" x2="261.56921938165306" y2="192.0" stroke-dasharray="4 3"/><polygon points="261.57,192.00 254.95,187.50 260.98,184.02" fill="currentColor" stroke="none"/><line x1="178.43078061834694" y1="144.0" x2="220" y2="216" stroke-dasharray="3 3"/><line x1="261.56921938165306" y1="192.0" x2="220" y2="216" stroke-dasharray="3 3"/><text x="118" y="182" fill="currentColor" stroke="none" >mg sin θ</text><text x="270" y="205" fill="currentColor" stroke="none" >mg cos θ</text><text x="72" y="242" fill="currentColor" stroke="none" >θ</text><line x1="140" y1="108" x2="88" y2="138" stroke-dasharray="5 3"/><polygon points="88.00,138.00 92.50,131.39 95.98,137.41" fill="currentColor" stroke="none"/><text x="96" y="103" fill="currentColor" stroke="none" >+x</text></svg>
<figcaption>Fig. 5. Smooth inclined plane. The weight is resolved along and perpendicular to the plane (dashed components).</figcaption>
</figure>

Choose the positive $x$-axis down the plane and the positive $y$-axis perpendicular to the plane, directed away from the surface. The weight has a component $mg\sin\theta$ down the plane and a component $mg\cos\theta$ into the plane. The normal reaction acts along the positive $y$-axis.

Since there is no acceleration perpendicular to the plane,

$$
N-mg\cos\theta=0.
$$

Therefore,

$$
\boxed{N=mg\cos\theta}\tag{15}
$$

Applying Newton's second law along the plane,

$$
mg\sin\theta=ma.
$$

Cancelling $m$,

$$
\boxed{a=g\sin\theta}\tag{16}
$$

Thus, the acceleration is independent of mass. For $\theta=0$, it is zero. As $\theta$ approaches $90^\circ$, the acceleration approaches $g$, the acceleration of free fall.

**Worked example.** A block of mass $2\,\mathrm{kg}$ slides down a smooth plane inclined at $30^\circ$. Find its acceleration and normal reaction. If released from rest, find its speed after $2\,\mathrm s$.

$$
a=9.8\sin30^\circ=4.9\,\mathrm{m\,s^{-2}}.
$$

$$
N=2(9.8)\cos30^\circ=16.97\,\mathrm N.
$$

Using the equation $v=u+at$ for constant acceleration,

$$
v=0+4.9(2)=9.8\,\mathrm{m\,s^{-1}}.
$$

### Apparent weight in a lift

A person standing on the floor of a lift experiences two vertical forces: the weight $mg$ downwards and the normal reaction $N$ upwards. A weighing machine placed under the person's feet measures the normal force. This measured force is called the apparent weight. It need not equal the true weight $mg$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 280" width="430" style="max-width:100%;height:auto" role="img" aria-label="Apparent weight in a lift: the weighing machine reads the normal reaction N. The acceleration arrow is not a force." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><rect x="30" y="35" width="175" height="205" /><line x1="30" y1="215" x2="205" y2="215" stroke-width="2"/><rect x="73" y="202" width="88" height="13" /><circle cx="118" cy="88" r="15" /><line x1="118" y1="103" x2="118" y2="155" /><line x1="118" y1="116" x2="94" y2="141" /><line x1="118" y1="116" x2="142" y2="141" /><line x1="118" y1="155" x2="102" y2="202" /><line x1="118" y1="155" x2="134" y2="202" /><text x="118" y="260" fill="currentColor" stroke="none" text-anchor="middle">Weighing machine</text><line x1="217" y1="170" x2="217" y2="86" stroke-dasharray="5 4"/><polygon points="217.00,86.00 220.48,93.20 213.52,93.20" fill="currentColor" stroke="none"/><text x="224" y="120" fill="currentColor" stroke="none" >a</text><text x="325" y="24" fill="currentColor" stroke="none" text-anchor="middle">Forces on person</text><circle cx="325" cy="137" r="4" fill="currentColor"/><line x1="325" y1="137" x2="325" y2="53" stroke-width="2"/><polygon points="325.00,53.00 328.48,60.20 321.52,60.20" fill="currentColor" stroke="none"/><text x="335" y="54" fill="currentColor" stroke="none" >N</text><line x1="325" y1="137" x2="325" y2="221" stroke-width="2"/><polygon points="325.00,221.00 321.52,213.80 328.48,213.80" fill="currentColor" stroke="none"/><text x="336" y="225" fill="currentColor" stroke="none" >mg</text></svg>
<figcaption>Fig. 6. Apparent weight in a lift: the weighing machine reads the normal reaction N. The acceleration arrow is not a force.</figcaption>
</figure>

Choose vertically upwards as positive. If $a_y$ is the signed vertical acceleration of the lift and the person,

$$
N-mg=ma_y.
$$

Therefore,

$$
\boxed{N=m(g+a_y)}\tag{17}
$$

**Lift at rest or moving with constant velocity:** $a_y=0$, so $N=mg$. The apparent weight equals the true weight.

**Lift accelerating upwards with magnitude $a$:** $a_y=a$, so

$$
\boxed{N=m(g+a)}\tag{18}
$$

The person feels heavier.

**Lift accelerating downwards with magnitude $a$:** $a_y=-a$, so

$$
\boxed{N=m(g-a)}\tag{19}
$$

The person feels lighter. If the lift falls freely, $a=g$ and $N=0$. The person experiences apparent weightlessness, although gravity still acts.

It is the acceleration, not the direction of motion, that determines the apparent weight. A lift moving upwards but slowing down has downward acceleration and a reduced apparent weight.

**Worked example.** A person of mass $50\,\mathrm{kg}$ stands in a lift accelerating upwards at $2\,\mathrm{m\,s^{-2}}$. Find the apparent weight. What is the reading if the lift accelerates downwards at the same rate?

For upward acceleration,

$$
N=50(9.8+2)=590\,\mathrm N.
$$

For downward acceleration,

$$
N=50(9.8-2)=390\,\mathrm N.
$$

### Two connected bodies on a horizontal surface

Consider two blocks of masses $m_1$ and $m_2$ connected by a light inextensible string on a smooth horizontal surface. A horizontal force $F$ pulls block $m_2$ to the right. Since the string remains taut and its length is constant, both blocks have the same acceleration $a$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 260" width="430" style="max-width:100%;height:auto" role="img" aria-label="Two connected blocks on a smooth table. The lower diagrams show their horizontal forces; vertical forces balance." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="20" y1="142" x2="410" y2="142" stroke-width="2"/><rect x="76.0" y="104.0" width="68" height="38" fill="currentColor" fill-opacity=".07"/><rect x="236.0" y="104.0" width="78" height="38" fill="currentColor" fill-opacity=".07"/><text x="110" y="128" fill="currentColor" stroke="none" text-anchor="middle">m₁</text><text x="275" y="128" fill="currentColor" stroke="none" text-anchor="middle">m₂</text><line x1="144" y1="123" x2="236" y2="123" /><line x1="314" y1="123" x2="401" y2="123" stroke-width="2"/><polygon points="401.00,123.00 393.80,126.48 393.80,119.52" fill="currentColor" stroke="none"/><text x="394" y="111" fill="currentColor" stroke="none" >F</text><line x1="190" y1="68" x2="274" y2="68" stroke-dasharray="4 3"/><polygon points="274.00,68.00 266.80,71.48 266.80,64.52" fill="currentColor" stroke="none"/><text x="230" y="57" fill="currentColor" stroke="none" >a</text><text x="210" y="180" fill="currentColor" stroke="none" text-anchor="middle">Horizontal forces on each block</text><circle cx="90" cy="219" r="3" fill="currentColor"/><line x1="90" y1="219" x2="150" y2="219" stroke-width="2"/><polygon points="150.00,219.00 142.80,222.48 142.80,215.52" fill="currentColor" stroke="none"/><text x="145" y="207" fill="currentColor" stroke="none" >T</text><text x="72" y="242" fill="currentColor" stroke="none" >m₁</text><circle cx="280" cy="219" r="3" fill="currentColor"/><line x1="280" y1="219" x2="220" y2="219" stroke-width="2"/><polygon points="220.00,219.00 227.20,215.52 227.20,222.48" fill="currentColor" stroke="none"/><text x="218" y="207" fill="currentColor" stroke="none" >T</text><line x1="280" y1="219" x2="385" y2="219" stroke-width="2"/><polygon points="385.00,219.00 377.80,222.48 377.80,215.52" fill="currentColor" stroke="none"/><text x="383" y="207" fill="currentColor" stroke="none" >F</text><text x="271" y="242" fill="currentColor" stroke="none" >m₂</text></svg>
<figcaption>Fig. 7. Two connected blocks on a smooth table. The lower diagrams show their horizontal forces; vertical forces balance.</figcaption>
</figure>

For block $m_1$, the only horizontal force is the tension $T$ acting to the right. Hence,

$$
T=m_1a.\tag{20}
$$

For block $m_2$, the force $F$ acts to the right and the tension $T$ acts to the left. Therefore,

$$
F-T=m_2a.\tag{21}
$$

Adding equations (20) and (21),

$$
F=(m_1+m_2)a.
$$

Hence,

$$
\boxed{a=\frac{F}{m_1+m_2}}\tag{22}
$$

Substituting this into equation (20),

$$
\boxed{T=\frac{m_1F}{m_1+m_2}}\tag{23}
$$

The tension is an internal force when the two blocks and string are considered as one system. Therefore, it cancels when the equations for the two blocks are added. To determine tension, however, we must consider at least one block separately.

**Worked example.** Blocks of masses $2\,\mathrm{kg}$ and $3\,\mathrm{kg}$ are connected by a light string on a smooth table. A horizontal force of $20\,\mathrm N$ pulls the $3\,\mathrm{kg}$ block. Find their acceleration and the tension.

$$
a=\frac{20}{2+3}=4\,\mathrm{m\,s^{-2}}.
$$

For the $2\,\mathrm{kg}$ block,

$$
T=2(4)=8\,\mathrm N.
$$

### Two bodies connected over a pulley (Atwood machine)

Consider two bodies of masses $m_1$ and $m_2$ connected by a light inextensible string passing over an ideal fixed pulley. Let $m_2>m_1$. When released, the heavier body moves downwards and the lighter body moves upwards. Both have accelerations of the same magnitude $a$. The tension $T$ is the same on both sides of the pulley.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 465 248" width="465" style="max-width:100%;height:auto" role="img" aria-label="Atwood machine with m₂ &gt; m₁. Tension is the same on each side of the ideal pulley, and the acceleration magnitudes are equal." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><circle cx="105" cy="63" r="34" /><path d="M 71 112 L 71 63 A 34 34 0 0 1 139 63 L 139 166" stroke-width="2"/><line x1="105" y1="29" x2="105" y2="10" /><rect x="50.0" y="112.0" width="42" height="40" fill="currentColor" fill-opacity=".07"/><rect x="113.0" y="166.0" width="52" height="48" fill="currentColor" fill-opacity=".07"/><text x="71" y="137" fill="currentColor" stroke="none" text-anchor="middle">m₁</text><text x="139" y="195" fill="currentColor" stroke="none" text-anchor="middle">m₂</text><line x1="35" y1="155" x2="35" y2="101" stroke-dasharray="4 3"/><polygon points="35.00,101.00 38.48,108.20 31.52,108.20" fill="currentColor" stroke="none"/><text x="17" y="126" fill="currentColor" stroke="none" >a</text><line x1="177" y1="168" x2="177" y2="222" stroke-dasharray="4 3"/><polygon points="177.00,222.00 173.52,214.80 180.48,214.80" fill="currentColor" stroke="none"/><text x="184" y="201" fill="currentColor" stroke="none" >a</text><text x="325" y="22" fill="currentColor" stroke="none" text-anchor="middle">Free-body diagrams</text><circle cx="270" cy="120" r="3" fill="currentColor"/><line x1="270" y1="120" x2="270" y2="57" stroke-width="2"/><polygon points="270.00,57.00 273.48,64.20 266.52,64.20" fill="currentColor" stroke="none"/><text x="278" y="60" fill="currentColor" stroke="none" >T</text><line x1="270" y1="120" x2="270" y2="162" stroke-width="2"/><polygon points="270.00,162.00 266.52,154.80 273.48,154.80" fill="currentColor" stroke="none"/><text x="278" y="162" fill="currentColor" stroke="none" >m₁g</text><text x="263" y="111" fill="currentColor" stroke="none" text-anchor="end">m₁</text><circle cx="380" cy="120" r="3" fill="currentColor"/><line x1="380" y1="120" x2="380" y2="57" stroke-width="2"/><polygon points="380.00,57.00 383.48,64.20 376.52,64.20" fill="currentColor" stroke="none"/><text x="388" y="60" fill="currentColor" stroke="none" >T</text><line x1="380" y1="120" x2="380" y2="214" stroke-width="2"/><polygon points="380.00,214.00 376.52,206.80 383.48,206.80" fill="currentColor" stroke="none"/><text x="388" y="214" fill="currentColor" stroke="none" >m₂g</text><text x="373" y="111" fill="currentColor" stroke="none" text-anchor="end">m₂</text></svg>
<figcaption>Fig. 8. Atwood machine with m₂ &gt; m₁. Tension is the same on each side of the ideal pulley, and the acceleration magnitudes are equal.</figcaption>
</figure>

For $m_1$, choose the upward direction as positive. Newton's second law gives

$$
T-m_1g=m_1a.\tag{24}
$$

For $m_2$, choose the downward direction as positive. Then,

$$
m_2g-T=m_2a.\tag{25}
$$

Adding,

$$
m_2g-m_1g=(m_1+m_2)a.
$$

Therefore,

$$
\boxed{a=\frac{(m_2-m_1)g}{m_1+m_2}}\tag{26}
$$

From equation (24),

$$
T=m_1(g+a).
$$

Substituting the acceleration,

$$
T=m_1g\left(1+\frac{m_2-m_1}{m_1+m_2}\right)
$$

$$
=m_1g\frac{2m_2}{m_1+m_2}.
$$

Hence,

$$
\boxed{T=\frac{2m_1m_2g}{m_1+m_2}}\tag{27}
$$

If $m_1=m_2$, the acceleration is zero and the tension equals the weight of either mass. If $m_2$ is much greater than $m_1$, the acceleration approaches $g$.

**Worked example.** Masses of $3\,\mathrm{kg}$ and $5\,\mathrm{kg}$ are connected over a smooth, light pulley. Find the acceleration and tension.

$$
a=\frac{(5-3)9.8}{5+3}=2.45\,\mathrm{m\,s^{-2}}.
$$

The $5\,\mathrm{kg}$ mass moves downwards. For the lighter mass,

$$
T=3(9.8+2.45)=36.75\,\mathrm N.
$$

### A block on a table connected to a hanging body

Consider a block of mass $m_1$ on a smooth horizontal table connected by a light string passing over a smooth pulley at the edge of the table to a hanging body of mass $m_2$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 275" width="450" style="max-width:100%;height:auto" role="img" aria-label="A block on a smooth table connected to a hanging body. The tension pulls each block along the string." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="20" y1="110" x2="298" y2="110" stroke-width="2"/><line x1="298" y1="110" x2="298" y2="246" stroke-width="2"/><rect x="79.0" y="72.0" width="70" height="38" fill="currentColor" fill-opacity=".07"/><text x="96" y="104" fill="currentColor" stroke="none" text-anchor="middle">m₁</text><circle cx="320" cy="113" r="22" /><path d="M 149 91 L 320 91 A 22 22 0 0 1 342 113 L 342 176" stroke-width="2"/><rect x="315.0" y="176.0" width="54" height="38" fill="currentColor" fill-opacity=".07"/><text x="327" y="210" fill="currentColor" stroke="none" text-anchor="middle">m₂</text><line x1="114" y1="91" x2="114" y2="22" stroke-width="2"/><polygon points="114.00,22.00 117.48,29.20 110.52,29.20" fill="currentColor" stroke="none"/><text x="122" y="25" fill="currentColor" stroke="none" >N</text><line x1="114" y1="91" x2="114" y2="155" stroke-width="2"/><polygon points="114.00,155.00 110.52,147.80 117.48,147.80" fill="currentColor" stroke="none"/><text x="123" y="155" fill="currentColor" stroke="none" >m₁g</text><line x1="114" y1="91" x2="200" y2="91" stroke-width="2"/><polygon points="200.00,91.00 192.80,94.48 192.80,87.52" fill="currentColor" stroke="none"/><text x="195" y="81" fill="currentColor" stroke="none" >T</text><line x1="342" y1="195" x2="342" y2="133" stroke-width="2"/><polygon points="342.00,133.00 345.48,140.20 338.52,140.20" fill="currentColor" stroke="none"/><text x="353" y="136" fill="currentColor" stroke="none" >T</text><line x1="342" y1="195" x2="342" y2="255" stroke-width="2"/><polygon points="342.00,255.00 338.52,247.80 345.48,247.80" fill="currentColor" stroke="none"/><text x="353" y="255" fill="currentColor" stroke="none" >m₂g</text><line x1="206" y1="45" x2="270" y2="45" stroke-dasharray="4 3"/><polygon points="270.00,45.00 262.80,48.48 262.80,41.52" fill="currentColor" stroke="none"/><text x="235" y="34" fill="currentColor" stroke="none" >a</text><line x1="394" y1="175" x2="394" y2="232" stroke-dasharray="4 3"/><polygon points="394.00,232.00 390.52,224.80 397.48,224.80" fill="currentColor" stroke="none"/><text x="403" y="207" fill="currentColor" stroke="none" >a</text></svg>
<figcaption>Fig. 9. A block on a smooth table connected to a hanging body. The tension pulls each block along the string.</figcaption>
</figure>

For $m_1$, taking the direction towards the pulley as positive,

$$
T=m_1a.
$$

For $m_2$, taking downwards as positive,

$$
m_2g-T=m_2a.
$$

Adding,

$$
m_2g=(m_1+m_2)a.
$$

Therefore,

$$
\boxed{a=\frac{m_2g}{m_1+m_2},\qquad T=\frac{m_1m_2g}{m_1+m_2}}\tag{28}
$$

**Worked example.** A $4\,\mathrm{kg}$ block on a smooth table is connected to a hanging mass of $1\,\mathrm{kg}$. Find the acceleration and tension.

$$
a=\frac{1(9.8)}{4+1}=1.96\,\mathrm{m\,s^{-2}},\qquad T=4(1.96)=7.84\,\mathrm N.
$$

### Newton's second law in uniform circular motion

In uniform circular motion, the speed of a particle is constant but its velocity changes continuously in direction. Recall that the acceleration is directed towards the centre of the circle and has magnitude

$$
a_c=\frac{v^2}{r}=\omega^2r,
$$

where $v$ is the speed, $r$ is the radius and $\omega$ is the angular speed. Applying Newton's second law along the inward radial direction gives

$$
\boxed{\sum F_{\mathrm{inward}}=\frac{mv^2}{r}=m\omega^2r}\tag{29}
$$

The resultant inward force required for circular motion is called the **centripetal force**. It is not an additional type of force. It is the inward resultant of actual forces such as tension, gravity, friction or normal reaction.

For a particle tied to a string moving in a horizontal circle on a smooth table, the tension supplies the centripetal force. The normal reaction and weight balance vertically, and the radial equation is

$$
T=\frac{mv^2}{r}.
$$

If the string breaks, the tension disappears and the particle moves initially along the tangent to its path, not radially outwards.

### Banking of roads

A curved road is often made higher at its outer edge than at its inner edge. This arrangement is called banking. The banking allows a component of the normal reaction to supply the centripetal force.

Consider a vehicle of mass $m$ travelling with speed $v$ round a circular road of radius $r$ banked at angle $\theta$ to the horizontal. Assume that no lateral friction is needed. The weight $mg$ acts vertically downwards and the normal reaction $N$ is inclined at angle $\theta$ to the vertical, towards the centre of the curve.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 245" width="430" style="max-width:100%;height:auto" role="img" aria-label="Cross-section of a banked road. The inward horizontal component of N supplies centripetal force, while its vertical component balances mg." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="35" y1="213.6180487887657" x2="390" y2="84.40861562426385" stroke-width="2"/><line x1="35" y1="213.6180487887657" x2="390" y2="213.6180487887657" stroke-dasharray="4 3"/><rect x="175" y="105" width="90" height="40" transform="rotate(-20 220 125)" fill="currentColor" fill-opacity=".07"/><line x1="220" y1="125" x2="182.37778423417643" y2="21.633811713550074" stroke-width="2"/><polygon points="182.38,21.63 188.11,27.21 181.57,29.59" fill="currentColor" stroke="none"/><text x="165" y="20" fill="currentColor" stroke="none" >N</text><line x1="220" y1="125" x2="220" y2="228.36618828644993" stroke-width="2"/><polygon points="220.00,228.37 216.52,221.16 223.48,221.16" fill="currentColor" stroke="none"/><text x="231" y="220" fill="currentColor" stroke="none" >mg</text><line x1="220" y1="125" x2="220" y2="21.633811713550074" stroke-dasharray="4 3"/><line x1="182.37778423417643" y1="21.633811713550074" x2="220" y2="21.633811713550074" stroke-dasharray="4 3"/><text x="232" y="68" fill="currentColor" stroke="none" >N cos θ</text><text x="106" y="39" fill="currentColor" stroke="none" >N sin θ</text><text x="92" y="201.6180487887657" fill="currentColor" stroke="none" >θ</text><line x1="132" y1="90" x2="45" y2="90" /><polygon points="45.00,90.00 52.20,86.52 52.20,93.48" fill="currentColor" stroke="none"/><text x="35" y="79" fill="currentColor" stroke="none" >Centre of curve</text></svg>
<figcaption>Fig. 10. Cross-section of a banked road. The inward horizontal component of N supplies centripetal force, while its vertical component balances mg.</figcaption>
</figure>

There is no vertical acceleration, so

$$
N\cos\theta=mg.
$$

The horizontal component of the normal reaction supplies the centripetal force:

$$
N\sin\theta=\frac{mv^2}{r}.
$$

Dividing the second equation by the first,

$$
\tan\theta=\frac{mv^2/r}{mg}.
$$

Therefore,

$$
\boxed{\tan\theta=\frac{v^2}{rg}}\tag{30}
$$

or

$$
\boxed{v=\sqrt{rg\tan\theta}}\tag{31}
$$

This is the speed for which no frictional force is required on a road with the given banking angle and radius. At other speeds friction may be needed.

**Worked example.** A car travels round a curve of radius $50\,\mathrm m$ banked at $15^\circ$. Find the speed at which no lateral friction is needed.

$$
v=\sqrt{50(9.8)\tan15^\circ}=11.46\,\mathrm{m\,s^{-1}}.
$$

## 2.1.4 Frictional force

### Friction

Friction is the tangential contact force that opposes relative sliding or the tendency for relative sliding between two surfaces in contact. It arises from interactions between the surfaces. Friction is useful in walking, braking vehicles and gripping objects. It also causes wear and dissipates mechanical energy.

The direction of friction is determined by the relative motion or tendency of relative motion at the contact, rather than simply by the direction of the body's motion. For example, static friction acts forwards on the driven wheels of a car accelerating on a road without slipping.

### Static friction and limiting friction

Static friction acts between surfaces that are not sliding relative to each other. Consider a block on a rough horizontal table subjected to a gradually increasing horizontal force $F$. Initially the block remains at rest. Static friction balances the applied force.

If the applied force is increased, static friction also increases until it reaches a maximum value. This maximum is called limiting friction.

For ordinary dry surfaces, the magnitude of the limiting friction is approximately proportional to the normal reaction $N$:

$$
\boxed{f_{s,\max}=\mu_sN}\tag{32}
$$

where $\mu_s$ is the coefficient of static friction. It is dimensionless and depends on the nature and condition of the contacting surfaces.

Static friction adjusts itself according to the applied forces, up to its limiting value:

$$
\boxed{0\leq f_s\leq\mu_sN}\tag{33}
$$

The equality $f_s=\mu_sN$ holds only at impending sliding. It is incorrect to use this equality for every problem involving static friction.

### Kinetic friction

When one surface slides over another, the frictional force is called kinetic friction or sliding friction. In the elementary model of dry friction,

$$
\boxed{f_k=\mu_kN}\tag{34}
$$

where $\mu_k$ is the coefficient of kinetic friction. It is dimensionless. Usually $\mu_k<\mu_s$ for the same pair of surfaces. The kinetic friction is directed opposite to the relative sliding velocity at the contact.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 445 255" width="445" style="max-width:100%;height:auto" role="img" aria-label="Magnitude of friction as an applied horizontal force F is slowly increased. Static friction grows to its limiting value, then sliding friction is approximately constant." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="55" y1="218" x2="410" y2="218" /><polygon points="410.00,218.00 402.80,221.48 402.80,214.52" fill="currentColor" stroke="none"/><line x1="55" y1="218" x2="55" y2="22" /><polygon points="55.00,22.00 58.48,29.20 51.52,29.20" fill="currentColor" stroke="none"/><text x="393" y="237" fill="currentColor" stroke="none" >F</text><text x="29" y="20" fill="currentColor" stroke="none" >f</text><text x="39" y="236" fill="currentColor" stroke="none" >O</text><line x1="55" y1="218" x2="205" y2="68" stroke-width="2.4"/><circle cx="205" cy="68" r="3" fill="currentColor"/><line x1="205" y1="68" x2="205" y2="112" stroke-dasharray="4 3"/><line x1="205" y1="112" x2="388" y2="112" stroke-width="2.4"/><line x1="55" y1="68" x2="205" y2="68" stroke-dasharray="3 4"/><line x1="55" y1="112" x2="205" y2="112" stroke-dasharray="3 4"/><text x="47" y="72" fill="currentColor" stroke="none" text-anchor="end">μₛN</text><text x="47" y="116" fill="currentColor" stroke="none" text-anchor="end">μₖN</text><text x="109" y="125" fill="currentColor" stroke="none" >Static</text><text x="277" y="101" fill="currentColor" stroke="none" >Kinetic</text><text x="211" y="59" fill="currentColor" stroke="none" >Impending slip</text><line x1="205" y1="112" x2="205" y2="218" stroke-dasharray="3 4"/><text x="205" y="238" fill="currentColor" stroke="none" text-anchor="middle">μₛN</text></svg>
<figcaption>Fig. 11. Magnitude of friction as an applied horizontal force F is slowly increased. Static friction grows to its limiting value, then sliding friction is approximately constant.</figcaption>
</figure>

The above friction laws are approximate empirical relations. For many dry surfaces and ordinary sliding speeds, the frictional force is approximately independent of the apparent area of contact. These relations are not exact for all materials and conditions.

Rolling friction is the resistance associated with rolling bodies. It is generally much smaller than sliding friction for ordinary wheels on hard surfaces. This is why wheels and ball bearings help reduce resistance to motion.

| Static friction | Kinetic friction |
|---|---|
| Acts when surfaces do not slide relative to one another. | Acts when surfaces slide relative to one another. |
| Adjusts to the required value up to a maximum. | Approximately equal to $\mu_kN$ in the dry-friction model. |
| Maximum value is $\mu_sN$. | Usually smaller than limiting static friction. |

**Worked example.** A block of mass $10\,\mathrm{kg}$ rests on a horizontal table. The coefficients of static and kinetic friction are $0.40$ and $0.30$. Determine the frictional force when the horizontal applied force is (i) $20\,\mathrm N$ and (ii) $50\,\mathrm N$, and find the acceleration in the second case.

The normal reaction is $N=mg=98\,\mathrm N$. The limiting static friction is $0.40(98)=39.2\,\mathrm N$.

(i) Since $20<39.2$, the block remains at rest. The static friction is $20\,\mathrm N$, opposite to the applied force.

(ii) Since $50>39.2$, the block starts sliding. Kinetic friction is $0.30(98)=29.4\,\mathrm N$.

$$
a=\frac{50-29.4}{10}=2.06\,\mathrm{m\,s^{-2}}.
$$

### Motion down a rough inclined plane

Consider a block of mass $m$ sliding down a rough plane inclined at an angle $\theta$ to the horizontal. The weight acts downwards, the normal reaction acts perpendicular to the plane, and kinetic friction acts up the plane.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 275" width="430" style="max-width:100%;height:auto" role="img" aria-label="Block sliding down a rough plane. Kinetic friction acts up the plane, opposite to relative sliding." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><path d="M 35 249.90 L 366 58.80 L 366 249.90 Z" /><rect x="190" y="101" width="60" height="38" transform="rotate(-30 220 120)" fill="currentColor" fill-opacity=".07"/><line x1="220" y1="120" x2="171" y2="35.129999999999995" stroke-width="2"/><polygon points="171.00,35.13 177.62,39.63 171.59,43.11" fill="currentColor" stroke="none"/><text x="153" y="32" fill="currentColor" stroke="none" >N</text><line x1="220" y1="120" x2="220" y2="216" stroke-width="2"/><polygon points="220.00,216.00 216.52,208.80 223.48,208.80" fill="currentColor" stroke="none"/><text x="228" y="224" fill="currentColor" stroke="none" >mg</text><line x1="220" y1="120" x2="178.43078061834694" y2="144.0" stroke-dasharray="4 3"/><polygon points="178.43,144.00 182.93,137.38 186.41,143.41" fill="currentColor" stroke="none"/><line x1="220" y1="120" x2="261.56921938165306" y2="192.0" stroke-dasharray="4 3"/><polygon points="261.57,192.00 254.95,187.50 260.98,184.02" fill="currentColor" stroke="none"/><line x1="178.43078061834694" y1="144.0" x2="220" y2="216" stroke-dasharray="3 3"/><line x1="261.56921938165306" y1="192.0" x2="220" y2="216" stroke-dasharray="3 3"/><text x="118" y="182" fill="currentColor" stroke="none" >mg sin θ</text><text x="270" y="205" fill="currentColor" stroke="none" >mg cos θ</text><text x="72" y="242" fill="currentColor" stroke="none" >θ</text><line x1="220" y1="120" x2="297.9422863405995" y2="75.0" stroke-width="2"/><polygon points="297.94,75.00 293.44,81.62 289.96,75.59" fill="currentColor" stroke="none"/><text x="300" y="70" fill="currentColor" stroke="none" >fₖ</text></svg>
<figcaption>Fig. 12. Block sliding down a rough plane. Kinetic friction acts up the plane, opposite to relative sliding.</figcaption>
</figure>

Resolving the forces perpendicular to the plane, since there is no acceleration in that direction,

$$
N=mg\cos\theta.
$$

The kinetic friction is

$$
f_k=\mu_kmg\cos\theta.
$$

Taking down the plane as positive, Newton's second law gives

$$
mg\sin\theta-f_k=ma.
$$

Substituting,

$$
mg\sin\theta-\mu_kmg\cos\theta=ma.
$$

Cancelling $m$,

$$
\boxed{a=g(\sin\theta-\mu_k\cos\theta)}\tag{35}
$$

This expression assumes that the block is sliding downwards. If the result is negative, the downward-moving block is slowing down. The direction of friction must be reconsidered if its motion changes.

### Angle of repose

The angle of repose is the angle of inclination of a rough plane to the horizontal at which a body placed on the plane is just about to slide down under its own weight.

Let this angle be $\theta_r$. At impending sliding, the component of weight down the plane equals limiting friction:

$$
mg\sin\theta_r=\mu_sN.
$$

Also, $N=mg\cos\theta_r$. Substituting,

$$
mg\sin\theta_r=\mu_smg\cos\theta_r.
$$

Dividing by $mg\cos\theta_r$,

$$
\boxed{\mu_s=\tan\theta_r}\tag{36}
$$

Thus, the coefficient of static friction can be determined by measuring the angle of repose.

**Worked example.** A block slides down a plane inclined at $30^\circ$ with coefficient of kinetic friction $0.20$. Find its acceleration. If the coefficient of static friction is $0.40$, find the angle of repose.

$$
a=9.8(\sin30^\circ-0.20\cos30^\circ)
$$

$$
=9.8(0.5-0.1732)=3.20\,\mathrm{m\,s^{-2}}.
$$

For the angle of repose,

$$
\theta_r=\tan^{-1}(0.40)=21.8^\circ.
$$

### Vehicle moving on a level circular road

On a level circular road, the static friction between the tyres and the road supplies the horizontal centripetal force, provided the tyres do not slide sideways. The normal reaction is $N=mg$. The required inward force is $mv^2/r$ and the maximum available static friction is $\mu_smg$.

For motion without lateral slipping,

$$
\frac{mv^2}{r}\leq\mu_smg.
$$

Cancelling $m$ and rearranging,

$$
\boxed{v_{\max}=\sqrt{\mu_srg}}\tag{37}
$$

The maximum speed decreases when the road becomes slippery because the coefficient of static friction decreases.

**Worked example.** A car travels on a level circular road of radius $40\,\mathrm m$. The coefficient of static friction between tyres and road is $0.50$. Find the maximum speed without lateral slipping.

$$
v_{\max}=\sqrt{0.50(40)(9.8)}=14\,\mathrm{m\,s^{-1}}.
$$

## 2.2 Energy and Energy Conservation

## 2.2.1 Work, kinetic energy and the work–energy theorem

### Work done by a constant force

In physics, work is done by a force when the point of application of the force undergoes a displacement having a component along the force.

Consider a constant force $\mathbf F$ acting on a body which undergoes displacement $\mathbf s$. The work done by the force is defined as the scalar product of the force and displacement.

$$
\boxed{W=\mathbf F\cdot\mathbf s=Fs\cos\theta}\tag{38}
$$

Here $\theta$ is the angle between force and displacement. Work is a scalar quantity. Its SI unit is joule (J). One joule is the work done by a force of one newton acting through a displacement of one metre along the direction of the force.

$$
1\,\mathrm J=1\,\mathrm{N\,m}=1\,\mathrm{kg\,m^2\,s^{-2}}.
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 210" width="430" style="max-width:100%;height:auto" role="img" aria-label="Work of an inclined constant force. Only the component F cos θ along the displacement contributes to work." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="30" y1="162" x2="397" y2="162" /><rect x="68.0" y="124.0" width="52" height="38" fill="currentColor" fill-opacity=".07"/><rect x="304" y="124" width="52" height="38" stroke-dasharray="4 4"/><line x1="94" y1="143" x2="213" y2="74" stroke-width="2"/><polygon points="213.00,74.00 208.51,80.62 205.02,74.60" fill="currentColor" stroke="none"/><text x="220" y="74" fill="currentColor" stroke="none" >F</text><line x1="94" y1="143" x2="330" y2="143" stroke-width="2"/><polygon points="330.00,143.00 322.80,146.48 322.80,139.52" fill="currentColor" stroke="none"/><text x="217" y="133" fill="currentColor" stroke="none" >s</text><path d="M 133 143 A 39 39 0 0 0 127.8 123.5" /><text x="145" y="131" fill="currentColor" stroke="none" >θ</text><text x="94" y="188" fill="currentColor" stroke="none" text-anchor="middle">Initial</text><text x="330" y="188" fill="currentColor" stroke="none" text-anchor="middle">Final</text></svg>
<figcaption>Fig. 13. Work of an inclined constant force. Only the component F cos θ along the displacement contributes to work.</figcaption>
</figure>

Work is positive if $\theta<90^\circ$, negative if $\theta>90^\circ$ and zero if $\theta=90^\circ$ or the displacement is zero. For instance, gravity does positive work on a falling object and negative work on an object moving upwards. The normal reaction of a stationary smooth surface does no work on a body sliding along that surface, because the reaction is perpendicular to the displacement. The inward centripetal force in uniform circular motion does no work, since it is perpendicular to the instantaneous displacement.

If several forces act on the same particle, the net work is the sum of the work done by the individual forces:

$$
\boxed{W_{\mathrm{net}}=\sum_i W_i}\tag{39}
$$

**Worked example.** A box is pulled along a horizontal floor through $5\,\mathrm m$ by a constant force of $40\,\mathrm N$ acting at $60^\circ$ to the horizontal. A kinetic frictional force of $10\,\mathrm N$ opposes the motion. Find the work done by the pulling force, friction and the net work.

$$
W_F=40(5)\cos60^\circ=100\,\mathrm J.
$$

$$
W_f=10(5)\cos180^\circ=-50\,\mathrm J.
$$

Weight and normal reaction do no work. Hence $W_{\mathrm{net}}=100-50=50\,\mathrm J$.

### Kinetic energy

Energy is the capacity of a system to do work. The energy possessed by a body because of its motion is called kinetic energy.

For a body of mass $m$ moving with speed $v$, its kinetic energy is

$$
\boxed{K=\frac12mv^2}\tag{40}
$$

Kinetic energy is a scalar and its SI unit is joule. It is always nonnegative. Doubling the speed of a body increases its kinetic energy four times, while doubling its mass at the same speed doubles its kinetic energy.

Since the speed depends on the frame of reference, kinetic energy also depends on the frame of reference.

### Work–energy theorem

The work–energy theorem states that the net work done by all forces acting on a particle is equal to the change in its kinetic energy.

$$
\boxed{W_{\mathrm{net}}=K_f-K_i=\Delta K}\tag{41}
$$

We shall establish the theorem first for motion under a constant net force along a straight line. Consider a body of constant mass $m$, initial velocity $u$ and final velocity $v$, undergoing displacement $s$ under constant acceleration $a$. Choose the positive axis along the displacement.

From Newton's second law, the signed net force is $F=ma$. The net work is

$$
W_{\mathrm{net}}=Fs=mas.
$$

Recall the equation of motion for constant acceleration:

$$
v^2=u^2+2as.
$$

Rearranging,

$$
as=\frac{v^2-u^2}{2}.
$$

Substituting,

$$
W_{\mathrm{net}}=m\frac{v^2-u^2}{2}
$$

$$
=\frac12mv^2-\frac12mu^2.
$$

Identifying the initial and final kinetic energies,

$$
\boxed{W_{\mathrm{net}}=K_f-K_i}
$$

Positive net work increases the kinetic energy, while negative net work decreases it. If the net work is zero, the speed is unchanged between the initial and final points. The theorem remains valid for varying forces and curved paths, as shown in the next section.

**Worked example 1.** A body of mass $3\,\mathrm{kg}$ moving with speed $2\,\mathrm{m\,s^{-1}}$ receives a net work of $18\,\mathrm J$. Find its final speed.

$$
K_i=\frac12(3)(2^2)=6\,\mathrm J.
$$

By the work–energy theorem,

$$
K_f=K_i+W_{\mathrm{net}}=6+18=24\,\mathrm J.
$$

$$
\frac12(3)v^2=24\quad\Rightarrow\quad v=4\,\mathrm{m\,s^{-1}}.
$$

**Worked example 2.** A $1000\,\mathrm{kg}$ car moving at $20\,\mathrm{m\,s^{-1}}$ is brought to rest by a constant net braking force of $4000\,\mathrm N$. Calculate its stopping distance.

The initial kinetic energy is

$$
K_i=\frac12(1000)(20)^2=2\times10^5\,\mathrm J.
$$

The final kinetic energy is zero. The braking force acts opposite to the displacement, so $W_{\mathrm{net}}=-4000s$.

$$
-4000s=0-2\times10^5.
$$

Hence $s=50\,\mathrm m$.

## 2.2.2 Work and energy with varying forces, power

### Work done by a varying force

When a force changes with position, the work cannot generally be calculated by multiplying the force at one point by the total displacement. We divide the path into small elements so that the force is approximately constant over each element.

For a small displacement $d\mathbf r$, the elementary work is

$$
dW=\mathbf F\cdot d\mathbf r.
$$

Integrating along the actual path from the initial position A to the final position B gives

$$
\boxed{W=\int_A^B\mathbf F\cdot d\mathbf r}\tag{42}
$$

This is called a line integral of force. For motion along the $x$-axis, only the $x$-component of force contributes:

$$
\boxed{W=\int_{x_i}^{x_f}F_x(x)\,dx}\tag{43}
$$

The work done is the signed area under the force–position graph between the initial and final positions. Areas above the position axis are positive and areas below it are negative when the particle moves in the positive $x$-direction.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 445 255" width="445" style="max-width:100%;height:auto" role="img" aria-label="Work done by a varying force equals the signed area under the force–position curve between the limits." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="55" y1="220" x2="414" y2="220" /><polygon points="414.00,220.00 406.80,223.48 406.80,216.52" fill="currentColor" stroke="none"/><line x1="55" y1="220" x2="55" y2="25" /><polygon points="55.00,25.00 58.48,32.20 51.52,32.20" fill="currentColor" stroke="none"/><text x="418" y="225" fill="currentColor" stroke="none" >x</text><text x="28" y="22" fill="currentColor" stroke="none" >Fₓ</text><text x="39" y="238" fill="currentColor" stroke="none" >O</text><polygon points="150.0,220.0 150.0,190.0 152.1,189.3 154.2,188.6 156.3,187.9 158.4,187.2 160.6,186.5 162.7,185.7 164.8,185.0 166.9,184.2 169.0,183.4 171.1,182.6 173.2,181.8 175.3,180.9 177.4,180.1 179.6,179.2 181.7,178.3 183.8,177.4 185.9,176.5 188.0,175.6 190.1,174.7 192.2,173.7 194.3,172.7 196.4,171.7 198.6,170.7 200.7,169.7 202.8,168.7 204.9,167.7 207.0,166.6 209.1,165.5 211.2,164.4 213.3,163.3 215.4,162.2 217.6,161.1 219.7,159.9 221.8,158.8 223.9,157.6 226.0,156.4 228.1,155.2 230.2,154.0 232.3,152.7 234.4,151.5 236.6,150.2 238.7,148.9 240.8,147.6 242.9,146.3 245.0,145.0 247.1,143.7 249.2,142.3 251.3,140.9 253.4,139.5 255.6,138.1 257.7,136.7 259.8,135.3 261.9,133.9 264.0,132.4 266.1,130.9 268.2,129.4 270.3,127.9 272.4,126.4 274.6,124.9 276.7,123.3 278.8,121.8 280.9,120.2 283.0,118.6 285.1,117.0 287.2,115.4 289.3,113.7 291.4,112.1 293.6,110.4 295.7,108.7 297.8,107.0 299.9,105.3 302.0,103.6 304.1,101.9 306.2,100.1 308.3,98.3 310.4,96.5 312.6,94.7 314.7,92.9 316.8,91.1 318.9,89.3 321.0,87.4 323.1,85.5 325.2,83.6 327.3,81.7 329.4,79.8 331.6,77.9 333.7,75.9 335.8,74.0 337.9,72.0 340.0,70.0 340.0,220.0" fill="currentColor" fill-opacity=".10" stroke="none"/><polyline points="55.00,205.00 57.61,204.99 60.23,204.95 62.84,204.90 65.45,204.82 68.06,204.72 70.67,204.59 73.29,204.44 75.90,204.27 78.51,204.08 81.12,203.87 83.74,203.63 86.35,203.37 88.96,203.08 91.58,202.78 94.19,202.45 96.80,202.10 99.41,201.72 102.03,201.32 104.64,200.90 107.25,200.46 109.86,200.00 112.47,199.51 115.09,199.00 117.70,198.47 120.31,197.91 122.92,197.33 125.54,196.73 128.15,196.11 130.76,195.46 133.38,194.79 135.99,194.10 138.60,193.38 141.21,192.65 143.82,191.89 146.44,191.10 149.05,190.30 151.66,189.47 154.28,188.62 156.89,187.75 159.50,186.85 162.11,185.93 164.72,184.99 167.34,184.03 169.95,183.04 172.56,182.03 175.18,181.00 177.79,179.94 180.40,178.86 183.01,177.76 185.62,176.64 188.24,175.49 190.85,174.33 193.46,173.14 196.07,171.92 198.69,170.69 201.30,169.43 203.91,168.14 206.53,166.84 209.14,165.51 211.75,164.16 214.36,162.79 216.97,161.39 219.59,159.98 222.20,158.54 224.81,157.07 227.43,155.59 230.04,154.08 232.65,152.55 235.26,150.99 237.88,149.42 240.49,147.82 243.10,146.19 245.71,144.55 248.32,142.88 250.94,141.19 253.55,139.48 256.16,137.74 258.77,135.98 261.39,134.20 264.00,132.40 266.61,130.57 269.23,128.72 271.84,126.85 274.45,124.96 277.06,123.04 279.68,121.10 282.29,119.14 284.90,117.15 287.51,115.15 290.12,113.12 292.74,111.06 295.35,108.99 297.96,106.89 300.57,104.77 303.19,102.62 305.80,100.46 308.41,98.27 311.02,96.05 313.64,93.82 316.25,91.56 318.86,89.28 321.48,86.98 324.09,84.65 326.70,82.31 329.31,79.94 331.93,77.54 334.54,75.13 337.15,72.69 339.76,70.22 342.38,67.74 344.99,65.23 347.60,62.70 350.21,60.15 352.82,57.58 355.44,54.98 358.05,52.36 360.66,49.72 363.27,47.05 365.89,44.36 368.50,41.65" stroke-width="2.1"/><line x1="150" y1="190" x2="150" y2="220" stroke-dasharray="4 3"/><line x1="340" y1="70" x2="340" y2="220" stroke-dasharray="4 3"/><text x="150" y="239" fill="currentColor" stroke="none" text-anchor="middle">xᵢ</text><text x="340" y="239" fill="currentColor" stroke="none" text-anchor="middle">x_f</text><text x="248" y="190" fill="currentColor" stroke="none" text-anchor="middle">Work = area</text><text x="322" y="55" fill="currentColor" stroke="none" >Fₓ(x)</text></svg>
<figcaption>Fig. 14. Work done by a varying force equals the signed area under the force–position curve between the limits.</figcaption>
</figure>

**Worked example.** A force $F_x=3x^2$ acts along the $x$-axis, with $F_x$ in newtons and $x$ in metres. Calculate the work done in moving a body from $x=1\,\mathrm m$ to $x=3\,\mathrm m$.

$$
W=\int_1^3 3x^2\,dx.
$$

Using $\int x^n dx=x^{n+1}/(n+1)$ for $n\ne-1$,

$$
W=[x^3]_1^3=27-1=26\,\mathrm J.
$$

### General proof of the work–energy theorem

Consider a particle of constant mass $m$ moving under a resultant force that may vary in magnitude and direction. Newton's second law is

$$
\mathbf F_{\mathrm{net}}=m\frac{d\mathbf v}{dt}.
$$

The elementary net work is

$$
dW_{\mathrm{net}}=\mathbf F_{\mathrm{net}}\cdot d\mathbf r.
$$

Since $d\mathbf r=\mathbf v\,dt$,

$$
dW_{\mathrm{net}}=m\frac{d\mathbf v}{dt}\cdot\mathbf v\,dt.
$$

Using the differentiation rule for the scalar product,

$$
\frac{d}{dt}(\mathbf v\cdot\mathbf v)=2\mathbf v\cdot\frac{d\mathbf v}{dt}.
$$

Since $\mathbf v\cdot\mathbf v=v^2$,

$$
dW_{\mathrm{net}}=\frac m2\frac{d(v^2)}{dt}\,dt
$$

$$
=d\left(\frac12mv^2\right)=dK.
$$

Integrating between the initial and final states,

$$
W_{\mathrm{net}}=\int_{K_i}^{K_f}dK.
$$

Hence,

$$
\boxed{W_{\mathrm{net}}=K_f-K_i}\tag{44}
$$

Thus, the work–energy theorem is valid even when the force varies and the particle follows a curved path. We use it for nonrelativistic motion of particles of constant mass.

### Work done by a spring force

Consider a light spring fixed at one end. Let $x$ be the displacement of its free end from its unstretched position, measured along the spring. For small deformations within the range of linear elasticity, Hooke's law states that the restoring force exerted by the spring is proportional to the displacement and is opposite to it:

$$
\boxed{F_s=-kx}\tag{45}
$$

where $k$ is the spring constant, measured in $\mathrm{N\,m^{-1}}$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 280" width="440" style="max-width:100%;height:auto" role="img" aria-label="Hooke’s law. The spring force always acts towards the natural-length position." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="45" y1="24" x2="45" y2="72" stroke-width="2"/><polyline points="45.0,48.0 60.0,48.0 68.3,39.0 76.7,57.0 85.0,39.0 93.3,57.0 101.7,39.0 110.0,57.0 118.3,39.0 126.7,57.0 135.0,39.0 143.3,57.0 151.7,39.0 160.0,57.0 168.3,39.0 176.7,57.0 185.0,39.0 193.3,57.0 201.7,39.0 210.0,48.0 230.0,48.0" stroke-width="1.8"/><rect x="230.0" y="30.0" width="44" height="36" fill="currentColor" fill-opacity=".07"/><text x="50" y="29" fill="currentColor" stroke="none" >Natural length (x = 0)</text><line x1="45" y1="101" x2="45" y2="149" stroke-width="2"/><polyline points="45.0,125.0 60.0,125.0 72.8,116.0 85.6,134.0 98.3,116.0 111.1,134.0 123.9,116.0 136.7,134.0 149.4,116.0 162.2,134.0 175.0,116.0 187.8,134.0 200.6,116.0 213.3,134.0 226.1,116.0 238.9,134.0 251.7,116.0 264.4,134.0 277.2,116.0 290.0,125.0 310.0,125.0" stroke-width="1.8"/><rect x="310.0" y="107.0" width="44" height="36" fill="currentColor" fill-opacity=".07"/><text x="50" y="106" fill="currentColor" stroke="none" >Stretched (x &gt; 0)</text><line x1="332" y1="125" x2="267" y2="125" stroke-width="2"/><polygon points="267.00,125.00 274.20,121.52 274.20,128.48" fill="currentColor" stroke="none"/><text x="302" y="153" fill="currentColor" stroke="none" >Fₛ</text><line x1="45" y1="178" x2="45" y2="226" stroke-width="2"/><polyline points="45.0,202.0 60.0,202.0 64.4,193.0 68.9,211.0 73.3,193.0 77.8,211.0 82.2,193.0 86.7,211.0 91.1,193.0 95.6,211.0 100.0,193.0 104.4,211.0 108.9,193.0 113.3,211.0 117.8,193.0 122.2,211.0 126.7,193.0 131.1,211.0 135.6,193.0 140.0,202.0 160.0,202.0" stroke-width="1.8"/><rect x="160.0" y="184.0" width="44" height="36" fill="currentColor" fill-opacity=".07"/><text x="50" y="183" fill="currentColor" stroke="none" >Compressed (x &lt; 0)</text><line x1="182" y1="202" x2="247" y2="202" stroke-width="2"/><polygon points="247.00,202.00 239.80,205.48 239.80,198.52" fill="currentColor" stroke="none"/><text x="212" y="230" fill="currentColor" stroke="none" >Fₛ</text><line x1="252" y1="25" x2="252" y2="229" stroke-dasharray="4 4"/><text x="262" y="244" fill="currentColor" stroke="none" >x = 0 (centre reference)</text><line x1="45" y1="258" x2="400" y2="258" /><polygon points="400.00,258.00 392.80,261.48 392.80,254.52" fill="currentColor" stroke="none"/><text x="407" y="262" fill="currentColor" stroke="none" >x</text></svg>
<figcaption>Fig. 15. Hooke’s law. The spring force always acts towards the natural-length position.</figcaption>
</figure>

The negative sign indicates the restoring nature of the force. When the spring is stretched ($x>0$), the spring force acts in the negative direction. When it is compressed ($x<0$), the spring force acts in the positive direction.

The work done by the spring force as its free end moves from $x_1$ to $x_2$ is

$$
W_s=\int_{x_1}^{x_2}(-kx)\,dx.
$$

Taking the constant $-k$ outside the integral,

$$
W_s=-k\left[\frac{x^2}{2}\right]_{x_1}^{x_2}.
$$

Therefore,

$$
\boxed{W_s=\frac12kx_1^2-\frac12kx_2^2}\tag{46}
$$

The work done by the spring while stretching it from zero displacement to $x$ is negative, $-kx^2/2$. If it is stretched slowly by an external agent, the work done by that agent is positive, $kx^2/2$. In the latter case the force–extension graph of the external force is a straight line of slope $k$, and the work is the area of the triangle under the graph.

**Worked example.** A spring of spring constant $200\,\mathrm{N\,m^{-1}}$ is stretched slowly from its natural length to an extension of $0.10\,\mathrm m$. Find the work done by the external force and the spring force.

$$
W_{\mathrm{ext}}=\frac12kx^2=\frac12(200)(0.10)^2=1\,\mathrm J.
$$

The spring does $-1\,\mathrm J$ of work.

### Power

Power is the rate at which work is done or energy is transferred. If work $W$ is done in time interval $\Delta t$, the average power is

$$
\boxed{P_{\mathrm{av}}=\frac{W}{\Delta t}}\tag{47}
$$

Instantaneous power is defined as the limiting value of the average power as the time interval tends to zero:

$$
\boxed{P=\frac{dW}{dt}}\tag{48}
$$

Since $dW=\mathbf F\cdot d\mathbf r$,

$$
P=\mathbf F\cdot\frac{d\mathbf r}{dt}.
$$

But $d\mathbf r/dt=\mathbf v$. Hence,

$$
\boxed{P=\mathbf F\cdot\mathbf v=Fv\cos\theta}\tag{49}
$$

where $\theta$ is the angle between the force and the instantaneous velocity. If the force and velocity are parallel, $P=Fv$.

The SI unit of power is watt (W). One watt is one joule per second. A kilowatt is $10^3\,\mathrm W$. A kilowatt-hour (kWh) is a unit of energy, not power:

$$
1\,\mathrm{kWh}=1000\,\mathrm W\times3600\,\mathrm s=3.6\times10^6\,\mathrm J.
$$

**Worked example 1.** A motor lifts a load of mass $100\,\mathrm{kg}$ vertically upwards at a constant speed of $0.5\,\mathrm{m\,s^{-1}}$. Find its useful mechanical power.

At constant speed, the lifting force equals the weight, $F=mg=980\,\mathrm N$.

$$
P=Fv=980(0.5)=490\,\mathrm W.
$$

**Worked example 2.** A car moving at constant speed $15\,\mathrm{m\,s^{-1}}$ experiences a total resistive force of $600\,\mathrm N$. Find the power required to maintain its speed.

The driving force equals $600\,\mathrm N$ and is along the motion.

$$
P=600(15)=9000\,\mathrm W=9\,\mathrm{kW}.
$$

## 2.2.3 Gravitational potential energy and elastic potential energy

### Potential energy

Potential energy is energy associated with the configuration of a system of interacting bodies. For example, the Earth and a raised body have gravitational potential energy, while a deformed spring has elastic potential energy.

Potential energy is associated with forces whose work between two positions depends only on those positions. For such a force, the change in potential energy is defined as the negative of the work done by the force:

$$
\boxed{U_f-U_i=-W_{\mathrm c}}\tag{50}
$$

The subscript c indicates a conservative force, explained in detail in the next unit. Potential energy is measured in joules. Only differences of potential energy affect motion; the zero of potential energy may be chosen conveniently.

### Gravitational potential energy near the Earth's surface

Consider a body of mass $m$ moving from height $y_1$ to height $y_2$ near the Earth's surface. Choose the upward direction as the positive $y$-axis. Over the height considered, assume that $g$ is constant. The gravitational force is $F_y=-mg$.

The work done by gravity is

$$
W_g=\int_{y_1}^{y_2}(-mg)\,dy.
$$

Since $m$ and $g$ are constant,

$$
W_g=-mg[y]_{y_1}^{y_2}
$$

$$
=-mg(y_2-y_1).
$$

The change in gravitational potential energy is

$$
U_2-U_1=-W_g.
$$

Therefore,

$$
\boxed{U_2-U_1=mg(y_2-y_1)}\tag{51}
$$

Choose the reference level $y=0$ at which $U=0$. At height $y$,

$$
\boxed{U_g=mgy}\tag{52}
$$

Gravitational potential energy increases as the body is raised and decreases as it falls. The expression $mgy$ applies in a region near the Earth's surface where the gravitational acceleration can be regarded as constant.

### Conservation of mechanical energy under gravity

The sum of kinetic energy and potential energy of a system is called mechanical energy:

$$
E_{\mathrm{mech}}=K+U.
$$

Consider a body moving under gravity alone. Air resistance and other forces doing work are neglected. By the work–energy theorem,

$$
K_2-K_1=W_g.
$$

But $W_g=-(U_2-U_1)$. Therefore,

$$
K_2-K_1=-(U_2-U_1).
$$

Rearranging,

$$
K_1+U_1=K_2+U_2.
$$

Hence,

$$
\boxed{\frac12mv_1^2+mgy_1=\frac12mv_2^2+mgy_2}\tag{53}
$$

The total mechanical energy remains constant. As a falling body loses gravitational potential energy, it gains an equal amount of kinetic energy.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 280" width="430" style="max-width:100%;height:auto" role="img" aria-label="Energy conversion in free fall. Gravitational potential energy U decreases as kinetic energy K increases. Air resistance is neglected." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="32" y1="233" x2="200" y2="233" stroke-width="2"/><text x="34" y="251" fill="currentColor" stroke="none" >Ground</text><line x1="80" y1="42" x2="80" y2="233" stroke-dasharray="4 3"/><circle cx="80" cy="42" r="9" fill="currentColor" fill-opacity=".2"/><circle cx="80" cy="137.5" r="9" fill="currentColor" fill-opacity=".2"/><circle cx="80" cy="222" r="9" fill="currentColor" fill-opacity=".2"/><line x1="97" y1="59" x2="97" y2="117" /><polygon points="97.00,117.00 93.52,109.80 100.48,109.80" fill="currentColor" stroke="none"/><text x="106" y="91" fill="currentColor" stroke="none" >g</text><text x="30" y="37" fill="currentColor" stroke="none" >h</text><text x="27" y="141" fill="currentColor" stroke="none" >h/2</text><text x="230" y="22" fill="currentColor" stroke="none" text-anchor="start">Energy (same scale)</text><rect x="220" y="32" width="160" height="20" /><text x="300" y="46" fill="currentColor" stroke="none" text-anchor="middle">U</text><rect x="220" y="127.5" width="160" height="20" /><rect x="220" y="127.5" width="80.0" height="20" fill="currentColor" fill-opacity=".27"/><text x="260.0" y="141.5" fill="currentColor" stroke="none" text-anchor="middle">K</text><text x="340.0" y="141.5" fill="currentColor" stroke="none" text-anchor="middle">U</text><rect x="220" y="212" width="160" height="20" /><rect x="220" y="212" width="160" height="20" fill="currentColor" fill-opacity=".27"/><text x="300" y="226" fill="currentColor" stroke="none" text-anchor="middle">K</text><text x="220" y="261" fill="currentColor" stroke="none" >K + U = constant</text></svg>
<figcaption>Fig. 16. Energy conversion in free fall. Gravitational potential energy U decreases as kinetic energy K increases. Air resistance is neglected.</figcaption>
</figure>

**Worked example.** A stone of mass $2\,\mathrm{kg}$ is dropped from rest at a height of $20\,\mathrm m$. Neglect air resistance. Find its speed when it is $5\,\mathrm m$ above the ground.

Choose the ground as the zero level of potential energy. Initially $v_1=0$, $y_1=20\,\mathrm m$; finally $y_2=5\,\mathrm m$.

$$
0+mg(20)=\frac12mv_2^2+mg(5).
$$

Cancelling $m$ and rearranging,

$$
\frac12v_2^2=g(20-5)=147\,\mathrm{m^2\,s^{-2}}.
$$

$$
v_2=\sqrt{294}=17.15\,\mathrm{m\,s^{-1}}.
$$

### Elastic potential energy

Elastic potential energy is the energy stored in an elastic body because of its deformation.

Consider a spring obeying Hooke's law, $F_s=-kx$. Its natural length corresponds to $x=0$. The work done by the spring as its extension changes from $0$ to $x$ is

$$
W_s=\int_0^x(-kx')\,dx'=-\frac12kx^2.
$$

The change in elastic potential energy is $U(x)-U(0)=-W_s$. Choosing $U(0)=0$,

$$
\boxed{U_s=\frac12kx^2}\tag{54}
$$

The energy stored in a spring is positive for both stretching and compression. It depends on the square of the displacement from the natural length. This expression is valid for a spring obeying Hooke's law.

### Conversion between elastic potential energy and kinetic energy

Consider a block of mass $m$ attached to a spring of constant $k$ on a smooth horizontal table. If it is displaced and released, the spring force does work on the block. In the absence of friction, the mechanical energy remains constant:

$$
\boxed{\frac12mv^2+\frac12kx^2=\text{constant}}\tag{55}
$$

Suppose the block is released from rest at displacement $x=A$. Initially all its mechanical energy is elastic potential energy, $kA^2/2$. At any later displacement $x$,

$$
\frac12mv^2+\frac12kx^2=\frac12kA^2.
$$

At the natural length $x=0$, all the energy is kinetic. If $v_{\max}$ is the speed there,

$$
\frac12mv_{\max}^2=\frac12kA^2.
$$

Therefore,

$$
\boxed{v_{\max}=A\sqrt{\frac{k}{m}}}\tag{56}
$$

**Worked example.** A block of mass $0.50\,\mathrm{kg}$ is attached to a spring of constant $100\,\mathrm{N\,m^{-1}}$ on a smooth table. The spring is compressed by $0.20\,\mathrm m$ and the block is released from rest. Find the stored potential energy and the speed at the natural length of the spring.

$$
U_s=\frac12(100)(0.20)^2=2\,\mathrm J.
$$

At the natural length,

$$
\frac12(0.50)v^2=2.
$$

Therefore, $v=\sqrt8=2.83\,\mathrm{m\,s^{-1}}$.

## 2.2.4 Conservative and nonconservative forces, force and potential energy, energy diagrams

### Conservative forces

A force is conservative if the work done by it in moving a particle between two specified positions is independent of the path followed.

For a conservative force, the work done in moving a particle from A to B along one path is equal to the work done along any other path between the same points. When the particle returns from B to A, the work has the opposite sign. Thus the total work around a closed path is zero:

$$
\boxed{\oint\mathbf F_c\cdot d\mathbf r=0}\tag{57}
$$

Gravitational force, the ideal spring force and electrostatic force are examples of conservative forces. Near the Earth's surface, the work done by gravity depends only on the vertical displacement, regardless of the shape of the path.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 242" width="430" style="max-width:100%;height:auto" role="img" aria-label="Gravity is conservative: the work between A and B is −mgΔy along either path." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="45" y1="219" x2="395" y2="219" /><polygon points="395.00,219.00 387.80,222.48 387.80,215.52" fill="currentColor" stroke="none"/><line x1="45" y1="219" x2="45" y2="24" /><polygon points="45.00,24.00 48.48,31.20 41.52,31.20" fill="currentColor" stroke="none"/><text x="401" y="224" fill="currentColor" stroke="none" >x</text><text x="30" y="19" fill="currentColor" stroke="none" >y</text><circle cx="88" cy="183" r="4" fill="currentColor"/><circle cx="344" cy="64" r="4" fill="currentColor"/><path d="M 88 183 C 120 60 240 31 344 64" stroke-width="2"/><path d="M 88 183 Q 270 215 344 64" stroke-width="2" stroke-dasharray="5 3"/><text x="153" y="63" fill="currentColor" stroke="none" >Path 1</text><text x="222" y="210" fill="currentColor" stroke="none" >Path 2</text><text x="72" y="200" fill="currentColor" stroke="none" >A</text><text x="351" y="59" fill="currentColor" stroke="none" >B</text><line x1="380" y1="91" x2="380" y2="155" /><polygon points="380.00,155.00 376.52,147.80 383.48,147.80" fill="currentColor" stroke="none"/><text x="389" y="128" fill="currentColor" stroke="none" >mg</text><line x1="88" y1="183" x2="344" y2="183" stroke-dasharray="3 4"/><line x1="344" y1="183" x2="344" y2="64" stroke-dasharray="3 4"/><text x="351" y="128" fill="currentColor" stroke="none" >Δy</text></svg>
<figcaption>Fig. 17. Gravity is conservative: the work between A and B is −mgΔy along either path.</figcaption>
</figure>

A potential energy function can be associated with a conservative force. Its difference between two points is

$$
\boxed{U_B-U_A=-\int_A^B\mathbf F_c\cdot d\mathbf r}\tag{58}
$$

Since the integral is path independent, the potential energy is a function of position alone.

### Nonconservative forces

A force is nonconservative if its work between two points can depend on the path followed. Kinetic friction and air resistance are common examples.

Consider a block sliding on a rough horizontal floor. If kinetic friction has constant magnitude $f_k$ and the total distance travelled is $s$, the work done by friction is $-f_ks$. A longer path between the same two endpoints gives a greater magnitude of negative work. Thus kinetic friction is nonconservative.

The work done by a nonconservative force around a closed path need not be zero. Mechanical energy can be transferred to thermal energy or other forms of energy when nonconservative forces act. Total energy is conserved in an isolated system; mechanical energy alone need not be conserved.

| Conservative force | Nonconservative force |
|---|---|
| Work depends only on the initial and final positions. | Work may depend on the path followed. |
| Work around every closed path is zero. | Work around a closed path need not be zero. |
| Can be described by a potential energy function of position. | Generally cannot be described by a potential energy function of position alone. |
| Examples: gravity, ideal spring force. | Examples: kinetic friction, air resistance. |

### Law of conservation of mechanical energy

The total energy of an isolated system remains constant. If only conservative forces do work on a mechanical system, its total mechanical energy remains constant.

To derive the mechanical energy relation, separate the net work into the work done by conservative forces $W_c$ and the work done by other forces $W_{nc}$.

By the work–energy theorem,

$$
W_c+W_{nc}=K_f-K_i.
$$

For conservative forces,

$$
W_c=-(U_f-U_i).
$$

Substituting,

$$
-(U_f-U_i)+W_{nc}=K_f-K_i.
$$

Rearranging,

$$
W_{nc}=(K_f+U_f)-(K_i+U_i).
$$

Hence,

$$
\boxed{W_{nc}=\Delta(K+U)=\Delta E_{\mathrm{mech}}}\tag{59}
$$

If $W_{nc}=0$,

$$
\boxed{K_i+U_i=K_f+U_f}\tag{60}
$$

This is the principle of conservation of mechanical energy. The energies $U_i$ and $U_f$ must include all the conservative interactions chosen for the system. If kinetic friction does negative work on a sliding block, the mechanical energy of the block–Earth system decreases; the energy appears in other forms, mainly thermal energy of the contacting bodies.

**Worked example 1.** A block of mass $2\,\mathrm{kg}$ starts from rest and slides down a slope from a height of $5\,\mathrm m$. Friction does $-20\,\mathrm J$ of work. Find its speed at the bottom.

Take the bottom as the zero level of potential energy. Initially,

$$
K_i+U_i=0+2(9.8)(5)=98\,\mathrm J.
$$

Using equation (59),

$$
K_f+0=98-20=78\,\mathrm J.
$$

Therefore,

$$
\frac12(2)v^2=78\quad\Rightarrow\quad v=8.83\,\mathrm{m\,s^{-1}}.
$$

**Worked example 2.** A block of mass $1\,\mathrm{kg}$ moving at $4\,\mathrm{m\,s^{-1}}$ on a smooth horizontal surface strikes an initially unstretched spring of constant $100\,\mathrm{N\,m^{-1}}$. Find the maximum compression.

At maximum compression $x$, the block is momentarily at rest. Conservation of mechanical energy gives

$$
\frac12mv^2=\frac12kx^2.
$$

$$
x=v\sqrt{\frac{m}{k}}=4\sqrt{\frac1{100}}=0.40\,\mathrm m.
$$

### Relation between force and potential energy

For a conservative force acting along the $x$-axis, the change in potential energy for a small displacement $dx$ is the negative of the work done by the force.

$$
dU=-dW=-F_x\,dx.
$$

Dividing by $dx$,

$$
\boxed{F_x=-\frac{dU}{dx}}\tag{61}
$$

Thus the force is equal to the negative slope of the potential energy curve. If the potential energy increases with $x$, the slope is positive and the force acts in the negative $x$-direction. If potential energy decreases with $x$, the force acts in the positive $x$-direction.

For a conservative force in three dimensions, the corresponding relation is

$$
\boxed{\mathbf F_c=-\nabla U}\tag{62}
$$

where $\nabla U$ is the gradient of the potential energy, with components $\partial U/\partial x$, $\partial U/\partial y$ and $\partial U/\partial z$. The force points in the direction of the steepest decrease of potential energy.

For gravity, $U=mgy$ and $F_y=-dU/dy=-mg$, as expected. For a spring, $U=kx^2/2$ and

$$
F_x=-\frac{d}{dx}\left(\frac12kx^2\right)=-kx.
$$

This agrees with Hooke's law.

**Worked example.** The potential energy of a particle moving along the $x$-axis is $U(x)=4x^2-6x$, with $U$ in joules and $x$ in metres. Find the force at $x=2\,\mathrm m$.

$$
F_x=-\frac{dU}{dx}=-(8x-6).
$$

At $x=2\,\mathrm m$,

$$
F_x=-[8(2)-6]=-10\,\mathrm N.
$$

The force has magnitude $10\,\mathrm N$ and acts along the negative $x$-direction.

### Energy diagrams

An energy diagram is a graph of the potential energy $U(x)$ as a function of position. It gives useful information about the motion and equilibrium of a particle under a conservative force.

For one-dimensional motion with constant total mechanical energy $E$,

$$
E=K+U(x).
$$

Thus,

$$
\boxed{K=E-U(x)}\tag{63}
$$

Since $K=mv^2/2\geq0$, the particle can move only in regions where $E\geq U(x)$. The speed at any allowed position is

$$
\boxed{v=\sqrt{\frac{2[E-U(x)]}{m}}}\tag{64}
$$

A position where $E=U(x)$ has zero kinetic energy. If the potential rises beyond this point above the total energy, the particle cannot proceed further and reverses direction. Such a position is called a classical turning point, provided the force there is nonzero.

For a spring, $U(x)=kx^2/2$ is a parabola with its minimum at $x=0$. If the total energy is $E=kA^2/2$, the two turning points are $x=-A$ and $x=+A$. The particle moves between them and has its maximum speed at $x=0$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 445 275" width="445" style="max-width:100%;height:auto" role="img" aria-label="Energy diagram for a spring. The total energy E intersects U at the turning points ±A. The vertical gap E − U is kinetic energy." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="30" y1="222" x2="400" y2="222" /><polygon points="400.00,222.00 392.80,225.48 392.80,218.52" fill="currentColor" stroke="none"/><line x1="215" y1="238" x2="215" y2="25" /><polygon points="215.00,25.00 218.48,32.20 211.52,32.20" fill="currentColor" stroke="none"/><text x="407" y="227" fill="currentColor" stroke="none" >x</text><text x="224" y="22" fill="currentColor" stroke="none" >U, E</text><polyline points="65.00,42.31 67.50,48.25 70.00,54.09 72.50,59.83 75.00,65.47 77.50,71.01 80.00,76.45 82.50,81.79 85.00,87.03 87.50,92.18 90.00,97.22 92.50,102.16 95.00,107.00 97.50,111.74 100.00,116.38 102.50,120.93 105.00,125.37 107.50,129.71 110.00,133.95 112.50,138.10 115.00,142.14 117.50,146.08 120.00,149.93 122.50,153.67 125.00,157.31 127.50,160.86 130.00,164.30 132.50,167.64 135.00,170.89 137.50,174.03 140.00,177.08 142.50,180.02 145.00,182.87 147.50,185.61 150.00,188.26 152.50,190.80 155.00,193.25 157.50,195.60 160.00,197.84 162.50,199.99 165.00,202.03 167.50,203.98 170.00,205.83 172.50,207.58 175.00,209.22 177.50,210.77 180.00,212.22 182.50,213.56 185.00,214.81 187.50,215.96 190.00,217.01 192.50,217.96 195.00,218.81 197.50,219.55 200.00,220.20 202.50,220.75 205.00,221.20 207.50,221.55 210.00,221.80 212.50,221.95 215.00,222.00 217.50,221.95 220.00,221.80 222.50,221.55 225.00,221.20 227.50,220.75 230.00,220.20 232.50,219.55 235.00,218.81 237.50,217.96 240.00,217.01 242.50,215.96 245.00,214.81 247.50,213.56 250.00,212.22 252.50,210.77 255.00,209.22 257.50,207.58 260.00,205.83 262.50,203.98 265.00,202.03 267.50,199.99 270.00,197.84 272.50,195.60 275.00,193.25 277.50,190.80 280.00,188.26 282.50,185.61 285.00,182.87 287.50,180.02 290.00,177.08 292.50,174.03 295.00,170.89 297.50,167.64 300.00,164.30 302.50,160.86 305.00,157.31 307.50,153.67 310.00,149.93 312.50,146.08 315.00,142.14 317.50,138.10 320.00,133.95 322.50,129.71 325.00,125.37 327.50,120.93 330.00,116.38 332.50,111.74 335.00,107.00 337.50,102.16 340.00,97.22 342.50,92.18 345.00,87.03 347.50,81.79 350.00,76.45 352.50,71.01 355.00,65.47 357.50,59.83 360.00,54.09 362.50,48.25 365.00,42.31" stroke-width="2.3"/><line x1="35" y1="107" x2="392" y2="107" stroke-width="1.7"/><text x="393" y="100" fill="currentColor" stroke="none" >E</text><text x="358" y="41" fill="currentColor" stroke="none" >U(x)</text><line x1="95" y1="107" x2="95" y2="222" stroke-dasharray="4 3"/><circle cx="95" cy="107" r="3.4" fill="currentColor"/><text x="95" y="241" fill="currentColor" stroke="none" text-anchor="middle">−A</text><line x1="335" y1="107" x2="335" y2="222" stroke-dasharray="4 3"/><circle cx="335" cy="107" r="3.4" fill="currentColor"/><text x="335" y="241" fill="currentColor" stroke="none" text-anchor="middle">+A</text><text x="215" y="244" fill="currentColor" stroke="none" text-anchor="middle">0</text><line x1="275.0" y1="107" x2="275.0" y2="193.25" stroke-width="2"/><line x1="270.0" y1="107" x2="280.0" y2="107" /><line x1="270.0" y1="193.25" x2="280.0" y2="193.25" /><text x="267.0" y="147" fill="currentColor" stroke="none" text-anchor="end">K = E − U</text><text x="52" y="258" fill="currentColor" stroke="none" >Allowed region: −A ≤ x ≤ A</text></svg>
<figcaption>Fig. 18. Energy diagram for a spring. The total energy E intersects U at the turning points ±A. The vertical gap E − U is kinetic energy.</figcaption>
</figure>

### Equilibrium from the potential energy curve

A particle is in equilibrium at a position where the force is zero. From the relation $F_x=-dU/dx$, the condition for equilibrium at $x=x_0$ is

$$
\boxed{\left.\frac{dU}{dx}\right|_{x_0}=0}\tag{65}
$$

The nature of equilibrium can be understood from the shape of the potential energy curve.

**Stable equilibrium:** If $U$ has a local minimum at $x_0$, a small displacement to either side produces a force towards $x_0$. For example, a ball at the bottom of a smooth bowl or a block at the equilibrium position of a spring is in stable equilibrium. For a smooth nondegenerate minimum,

$$
\left.\frac{d^2U}{dx^2}\right|_{x_0}>0.
$$

**Unstable equilibrium:** If $U$ has a local maximum, a small displacement produces a force away from the equilibrium position. A ball balanced on the top of a hill is an example. For a smooth nondegenerate maximum,

$$
\left.\frac{d^2U}{dx^2}\right|_{x_0}<0.
$$

**Neutral equilibrium:** If potential energy is constant in the neighbourhood of an equilibrium position, the force remains zero when the particle is slightly displaced. A ball at rest on a smooth horizontal plane is an example. A zero second derivative by itself is not sufficient to establish neutral equilibrium; the shape of the potential curve must be examined.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 215" width="450" style="max-width:100%;height:auto" role="img" aria-label="Equilibrium at a local minimum, local maximum or flat potential. Arrows indicate the direction of force after a small displacement." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><text x="85" y="19" fill="currentColor" stroke="none" text-anchor="middle">Stable</text><line x1="20" y1="155" x2="150" y2="155" /><polygon points="150.00,155.00 142.80,158.48 142.80,151.52" fill="currentColor" stroke="none"/><line x1="30" y1="155" x2="30" y2="30" /><polygon points="30.00,30.00 33.48,37.20 26.52,37.20" fill="currentColor" stroke="none"/><text x="21" y="26" fill="currentColor" stroke="none" >U</text><text x="142" y="172" fill="currentColor" stroke="none" >x</text><polyline points="40.00,54.00 40.83,56.84 41.67,59.64 42.50,62.39 43.33,65.08 44.17,67.74 45.00,70.34 45.83,72.90 46.67,75.40 47.50,77.87 48.33,80.28 49.17,82.64 50.00,84.96 50.83,87.23 51.67,89.45 52.50,91.62 53.33,93.75 54.17,95.83 55.00,97.86 55.83,99.84 56.67,101.78 57.50,103.66 58.33,105.50 59.17,107.30 60.00,109.04 60.83,110.74 61.67,112.38 62.50,113.98 63.33,115.54 64.17,117.04 65.00,118.50 65.83,119.91 66.67,121.27 67.50,122.59 68.33,123.85 69.17,125.07 70.00,126.24 70.83,127.36 71.67,128.44 72.50,129.47 73.33,130.44 74.17,131.38 75.00,132.26 75.83,133.10 76.67,133.88 77.50,134.62 78.33,135.32 79.17,135.96 80.00,136.56 80.83,137.11 81.67,137.61 82.50,138.06 83.33,138.47 84.17,138.83 85.00,139.14 85.83,139.40 86.67,139.62 87.50,139.78 88.33,139.90 89.17,139.98 90.00,140.00 90.83,139.98 91.67,139.90 92.50,139.78 93.33,139.62 94.17,139.40 95.00,139.14 95.83,138.83 96.67,138.47 97.50,138.06 98.33,137.61 99.17,137.11 100.00,136.56 100.83,135.96 101.67,135.32 102.50,134.62 103.33,133.88 104.17,133.10 105.00,132.26 105.83,131.38 106.67,130.44 107.50,129.47 108.33,128.44 109.17,127.36 110.00,126.24 110.83,125.07 111.67,123.85 112.50,122.59 113.33,121.27 114.17,119.91 115.00,118.50 115.83,117.04 116.67,115.54 117.50,113.98 118.33,112.38 119.17,110.74 120.00,109.04 120.83,107.30 121.67,105.50 122.50,103.67 123.33,101.78 124.17,99.84 125.00,97.86 125.83,95.83 126.67,93.75 127.50,91.62 128.33,89.45 129.17,87.23 130.00,84.96 130.83,82.64 131.67,80.28 132.50,77.86 133.33,75.40 134.17,72.90 135.00,70.34 135.83,67.74 136.67,65.08 137.50,62.39 138.33,59.64 139.17,56.84 140.00,54.00" stroke-width="2"/><line x1="90" y1="155" x2="90" y2="140" stroke-dasharray="3 3"/><circle cx="90" cy="140" r="3" fill="currentColor"/><text x="90" y="174" fill="currentColor" stroke="none" text-anchor="middle">x₀</text><line x1="47" y1="194" x2="82" y2="194" /><polygon points="82.00,194.00 74.80,197.48 74.80,190.52" fill="currentColor" stroke="none"/><line x1="133" y1="194" x2="98" y2="194" /><polygon points="98.00,194.00 105.20,190.52 105.20,197.48" fill="currentColor" stroke="none"/><text x="225" y="19" fill="currentColor" stroke="none" text-anchor="middle">Unstable</text><line x1="160" y1="155" x2="290" y2="155" /><polygon points="290.00,155.00 282.80,158.48 282.80,151.52" fill="currentColor" stroke="none"/><line x1="170" y1="155" x2="170" y2="30" /><polygon points="170.00,30.00 173.48,37.20 166.52,37.20" fill="currentColor" stroke="none"/><text x="161" y="26" fill="currentColor" stroke="none" >U</text><text x="282" y="172" fill="currentColor" stroke="none" >x</text><polyline points="180.00,140.00 180.83,137.16 181.67,134.36 182.50,131.62 183.33,128.92 184.17,126.26 185.00,123.66 185.83,121.10 186.67,118.60 187.50,116.13 188.33,113.72 189.17,111.36 190.00,109.04 190.83,106.77 191.67,104.55 192.50,102.38 193.33,100.25 194.17,98.17 195.00,96.14 195.83,94.16 196.67,92.22 197.50,90.34 198.33,88.50 199.17,86.70 200.00,84.96 200.83,83.26 201.67,81.62 202.50,80.02 203.33,78.46 204.17,76.96 205.00,75.50 205.83,74.09 206.67,72.73 207.50,71.41 208.33,70.15 209.17,68.93 210.00,67.76 210.83,66.64 211.67,65.56 212.50,64.53 213.33,63.56 214.17,62.62 215.00,61.74 215.83,60.90 216.67,60.12 217.50,59.38 218.33,58.68 219.17,58.04 220.00,57.44 220.83,56.89 221.67,56.39 222.50,55.94 223.33,55.53 224.17,55.17 225.00,54.86 225.83,54.60 226.67,54.38 227.50,54.22 228.33,54.10 229.17,54.02 230.00,54.00 230.83,54.02 231.67,54.10 232.50,54.22 233.33,54.38 234.17,54.60 235.00,54.86 235.83,55.17 236.67,55.53 237.50,55.94 238.33,56.39 239.17,56.89 240.00,57.44 240.83,58.04 241.67,58.68 242.50,59.38 243.33,60.12 244.17,60.90 245.00,61.74 245.83,62.62 246.67,63.56 247.50,64.54 248.33,65.56 249.17,66.64 250.00,67.76 250.83,68.93 251.67,70.15 252.50,71.41 253.33,72.73 254.17,74.09 255.00,75.50 255.83,76.96 256.67,78.46 257.50,80.02 258.33,81.62 259.17,83.26 260.00,84.96 260.83,86.70 261.67,88.50 262.50,90.33 263.33,92.22 264.17,94.16 265.00,96.14 265.83,98.17 266.67,100.25 267.50,102.38 268.33,104.55 269.17,106.77 270.00,109.04 270.83,111.36 271.67,113.72 272.50,116.14 273.33,118.60 274.17,121.10 275.00,123.66 275.83,126.26 276.67,128.92 277.50,131.62 278.33,134.36 279.17,137.16 280.00,140.00" stroke-width="2"/><line x1="230" y1="155" x2="230" y2="54" stroke-dasharray="3 3"/><circle cx="230" cy="54" r="3" fill="currentColor"/><text x="230" y="174" fill="currentColor" stroke="none" text-anchor="middle">x₀</text><line x1="222" y1="194" x2="187" y2="194" /><polygon points="187.00,194.00 194.20,190.52 194.20,197.48" fill="currentColor" stroke="none"/><line x1="238" y1="194" x2="273" y2="194" /><polygon points="273.00,194.00 265.80,197.48 265.80,190.52" fill="currentColor" stroke="none"/><text x="365" y="19" fill="currentColor" stroke="none" text-anchor="middle">Neutral</text><line x1="300" y1="155" x2="430" y2="155" /><polygon points="430.00,155.00 422.80,158.48 422.80,151.52" fill="currentColor" stroke="none"/><line x1="310" y1="155" x2="310" y2="30" /><polygon points="310.00,30.00 313.48,37.20 306.52,37.20" fill="currentColor" stroke="none"/><text x="301" y="26" fill="currentColor" stroke="none" >U</text><text x="422" y="172" fill="currentColor" stroke="none" >x</text><polyline points="320.00,97.00 320.83,97.00 321.67,97.00 322.50,97.00 323.33,97.00 324.17,97.00 325.00,97.00 325.83,97.00 326.67,97.00 327.50,97.00 328.33,97.00 329.17,97.00 330.00,97.00 330.83,97.00 331.67,97.00 332.50,97.00 333.33,97.00 334.17,97.00 335.00,97.00 335.83,97.00 336.67,97.00 337.50,97.00 338.33,97.00 339.17,97.00 340.00,97.00 340.83,97.00 341.67,97.00 342.50,97.00 343.33,97.00 344.17,97.00 345.00,97.00 345.83,97.00 346.67,97.00 347.50,97.00 348.33,97.00 349.17,97.00 350.00,97.00 350.83,97.00 351.67,97.00 352.50,97.00 353.33,97.00 354.17,97.00 355.00,97.00 355.83,97.00 356.67,97.00 357.50,97.00 358.33,97.00 359.17,97.00 360.00,97.00 360.83,97.00 361.67,97.00 362.50,97.00 363.33,97.00 364.17,97.00 365.00,97.00 365.83,97.00 366.67,97.00 367.50,97.00 368.33,97.00 369.17,97.00 370.00,97.00 370.83,97.00 371.67,97.00 372.50,97.00 373.33,97.00 374.17,97.00 375.00,97.00 375.83,97.00 376.67,97.00 377.50,97.00 378.33,97.00 379.17,97.00 380.00,97.00 380.83,97.00 381.67,97.00 382.50,97.00 383.33,97.00 384.17,97.00 385.00,97.00 385.83,97.00 386.67,97.00 387.50,97.00 388.33,97.00 389.17,97.00 390.00,97.00 390.83,97.00 391.67,97.00 392.50,97.00 393.33,97.00 394.17,97.00 395.00,97.00 395.83,97.00 396.67,97.00 397.50,97.00 398.33,97.00 399.17,97.00 400.00,97.00 400.83,97.00 401.67,97.00 402.50,97.00 403.33,97.00 404.17,97.00 405.00,97.00 405.83,97.00 406.67,97.00 407.50,97.00 408.33,97.00 409.17,97.00 410.00,97.00 410.83,97.00 411.67,97.00 412.50,97.00 413.33,97.00 414.17,97.00 415.00,97.00 415.83,97.00 416.67,97.00 417.50,97.00 418.33,97.00 419.17,97.00 420.00,97.00" stroke-width="2"/><line x1="370" y1="155" x2="370" y2="97.0" stroke-dasharray="3 3"/><circle cx="370" cy="97.0" r="3" fill="currentColor"/><text x="370" y="174" fill="currentColor" stroke="none" text-anchor="middle">x₀</text><text x="370" y="198" fill="currentColor" stroke="none" text-anchor="middle">F = 0</text></svg>
<figcaption>Fig. 19. Equilibrium at a local minimum, local maximum or flat potential. Arrows indicate the direction of force after a small displacement.</figcaption>
</figure>

**Worked example.** The potential energy of a particle is $U(x)=2x^2-8x+10$, with $x$ in metres and $U$ in joules. Find the equilibrium position and determine its nature. Find the force at $x=3\,\mathrm m$.

$$
\frac{dU}{dx}=4x-8.
$$

At equilibrium, $4x-8=0$, giving $x_0=2\,\mathrm m$.

$$
\frac{d^2U}{dx^2}=4\,\mathrm{J\,m^{-2}}>0.
$$

The potential energy has a minimum at $x=2\,\mathrm m$, so the equilibrium is stable. At $x=3\,\mathrm m$,

$$
F_x=-(4x-8)=-(12-8)=-4\,\mathrm N.
$$

The force is directed towards the equilibrium position.

**Worked example.** A particle of mass $2\,\mathrm{kg}$ moves in a potential $U(x)=2x^2$, with $x$ in metres and $U$ in joules. Its total mechanical energy is $8\,\mathrm J$. Find the turning points and its speed at $x=1\,\mathrm m$.

At turning points, $E=U$:

$$
8=2x^2\quad\Rightarrow\quad x=\pm2\,\mathrm m.
$$

At $x=1\,\mathrm m$, $U=2\,\mathrm J$ and $K=8-2=6\,\mathrm J$.

$$
v=\sqrt{\frac{2K}{m}}=\sqrt6=2.45\,\mathrm{m\,s^{-1}}.
$$

## Questions

### Short Answer Questions (2 Marks)

1. Define force and state its SI unit.
2. Distinguish between contact and noncontact forces with examples.
3. What is meant by the resultant of a set of forces?
4. State Newton's first law of motion.
5. Define inertia. Give one example.
6. What is an inertial frame of reference?
7. Define linear momentum and state its SI unit.
8. State Newton's second law in terms of momentum.
9. Define one newton.
10. Distinguish between mass and weight.
11. State Newton's third law of motion.
12. Why do action and reaction forces not cancel each other?
13. Identify the reaction to the weight of a book resting on a table.
14. What is normal reaction?
15. What is tension in a string?
16. Define a free-body diagram.
17. State the condition for translational equilibrium of a particle.
18. Write the equations of equilibrium for a body supported by two inclined strings.
19. Write the expressions for the acceleration and normal reaction of a block on a smooth inclined plane.
20. What is apparent weight?
21. Under what condition does a person in a lift experience apparent weightlessness?
22. Write the expression for acceleration in an ideal Atwood machine.
23. Define centripetal force. Give an example of an actual force that supplies it.
24. What is banking of roads? Why is it useful?
25. Define frictional force.
26. Distinguish between static and kinetic friction.
27. Define limiting friction.
28. Define the coefficient of static friction.
29. Why is static friction not always equal to its limiting value?
30. Define angle of repose and write its relation to the coefficient of static friction.
31. Write the expression for the maximum speed of a vehicle on a level circular road without lateral slipping.
32. Define work done by a constant force and state its SI unit.
33. Give an example each of positive, negative and zero work.
34. Define kinetic energy.
35. State the work–energy theorem.
36. Why is the work done by the centripetal force in uniform circular motion zero?
37. Write the integral expression for the work done by a varying force along the $x$-axis.
38. What does the area under a force–position graph represent?
39. State Hooke's law and define spring constant.
40. Define average and instantaneous power.
41. Write the relation between power, force and velocity.
42. Distinguish between a kilowatt and a kilowatt-hour.
43. Define potential energy.
44. Write the expression for gravitational potential energy near the Earth's surface.
45. Write the expression for elastic potential energy of a spring.
46. Define conservative force. Give two examples.
47. Define nonconservative force. Give an example.
48. State the law of conservation of mechanical energy.
49. Write the relation between nonconservative work and the change in mechanical energy.
50. Write the relation between force and potential energy in one dimension.
51. What is meant by a classical turning point?
52. State the condition for equilibrium in terms of potential energy.
53. Distinguish between stable and unstable equilibrium using potential energy.
54. What is neutral equilibrium? Give an example.
55. A net force of $12\,\mathrm N$ acts on a body of mass $3\,\mathrm{kg}$. Find the acceleration.
56. Calculate the weight of a $20\,\mathrm{kg}$ body at a place where $g=9.8\,\mathrm{m\,s^{-2}}$.
57. A $60\,\mathrm{kg}$ person is in a lift accelerating downwards at $1\,\mathrm{m\,s^{-2}}$. Find the apparent weight.
58. Find the acceleration of a block sliding down a smooth $30^\circ$ incline.
59. Find the centripetal force on a $2\,\mathrm{kg}$ body moving with speed $4\,\mathrm{m\,s^{-1}}$ in a circle of radius $2\,\mathrm m$.
60. A block has normal reaction $50\,\mathrm N$ and coefficient of static friction $0.40$. Find the limiting friction.
61. Calculate the work done by a $10\,\mathrm N$ force acting at $60^\circ$ to a displacement of $4\,\mathrm m$.
62. Find the kinetic energy of a $4\,\mathrm{kg}$ body moving with speed $3\,\mathrm{m\,s^{-1}}$.
63. A motor does $1200\,\mathrm J$ of work in $4\,\mathrm s$. Find its average power.
64. Calculate the energy stored in a spring of constant $100\,\mathrm{N\,m^{-1}}$ compressed by $0.10\,\mathrm m$.
65. Find the force corresponding to $U(x)=3x^2$, at $x=2\,\mathrm m$, with all quantities in SI units.

### Short Essay Questions (6 Marks)

1. Explain Newton's first law and the concept of inertia. Explain inertial and noninertial frames.
2. State Newton's second law and obtain its form for a body of constant mass. Explain its physical significance.
3. State Newton's third law with examples. Explain why balanced forces on one body are not an action–reaction pair.
4. Distinguish between mass and weight. Explain normal reaction and tension with suitable free-body diagrams.
5. Explain the construction of a free-body diagram. Obtain the acceleration of a block on a smooth horizontal surface pulled by an inclined force.
6. Obtain the conditions for equilibrium of a body suspended by two strings. Hence find the tension when the arrangement is symmetrical.
7. Derive the acceleration and normal reaction of a block sliding down a smooth inclined plane.
8. Obtain expressions for the apparent weight of a person in a lift under different conditions of acceleration.
9. Derive expressions for acceleration and tension when two blocks on a smooth horizontal table are pulled by a horizontal force.
10. Obtain expressions for the acceleration and tension in an ideal Atwood machine.
11. Obtain the acceleration and tension of a block on a smooth table connected to a hanging mass.
12. Explain centripetal force. Obtain the condition for banking of a road when no friction is required.
13. Explain static, limiting and kinetic friction with a suitable graph.
14. Derive the expression for the acceleration of a block sliding down a rough inclined plane.
15. Define angle of repose and derive its relation to the coefficient of static friction.
16. Obtain the maximum speed of a vehicle on a level circular road without lateral slipping.
17. Define work. Explain the conditions for positive, negative and zero work with examples.
18. State and derive the work–energy theorem for a constant force.
19. Explain work done by a varying force and its interpretation using a force–position graph.
20. Derive the work–energy theorem for a particle moving under a varying force.
21. Using Hooke's law, derive the expression for the work done by a spring force between two extensions.
22. Define power and derive the relation $P=\mathbf F\cdot\mathbf v$. Distinguish between watt and kilowatt-hour.
23. Obtain the expression for gravitational potential energy near the Earth's surface.
24. Show that the mechanical energy of a body moving under gravity alone remains constant.
25. Derive the expression for elastic potential energy of a spring.
26. Distinguish between conservative and nonconservative forces. Explain the relation between conservative work and potential energy.
27. Derive the general relation between nonconservative work and change in mechanical energy. Hence state the condition for conservation of mechanical energy.
28. Obtain the relation between force and potential energy. Illustrate it using the ideal spring force.
29. Explain allowed regions, turning points and speed using the potential energy diagram of a spring.
30. Explain stable, unstable and neutral equilibrium using potential energy diagrams.
31. Two strings inclined at $30^\circ$ and $45^\circ$ to the horizontal support a mass of $5\,\mathrm{kg}$. Calculate both tensions.
32. A force of $25\,\mathrm N$ acts at $30^\circ$ above the horizontal on a $4\,\mathrm{kg}$ block on a smooth table. Find the acceleration and normal reaction.
33. A $70\,\mathrm{kg}$ person stands in a lift. Calculate the apparent weight when the lift accelerates upwards and downwards at $2\,\mathrm{m\,s^{-2}}$, and explain the reading during free fall.
34. Two masses of $4\,\mathrm{kg}$ and $6\,\mathrm{kg}$ are connected by a light string over an ideal pulley. Find the acceleration, direction of motion and tension.
35. A block of mass $5\,\mathrm{kg}$ on a smooth table is connected to a hanging mass of $2\,\mathrm{kg}$. Find the acceleration and tension. Calculate the speed after $2\,\mathrm s$ if released from rest.
36. A curve of radius $80\,\mathrm m$ is banked at $20^\circ$. Calculate the speed for which no friction is required and the normal reaction on a car of mass $1000\,\mathrm{kg}$ at this speed.
37. A block of mass $5\,\mathrm{kg}$ is on a rough horizontal floor with $\mu_s=0.40$ and $\mu_k=0.25$. Determine whether it moves under forces of $15\,\mathrm N$ and $30\,\mathrm N$. Find friction in both cases and the acceleration in the second case.
38. A block slides down a rough incline of angle $40^\circ$ and coefficient of kinetic friction $0.20$. Find its acceleration and speed after moving $3\,\mathrm m$ from rest.
39. A force of $40\,\mathrm N$ pulls a box through $6\,\mathrm m$ at an angle of $30^\circ$ above the horizontal. Friction is $15\,\mathrm N$. Calculate the work done by each force and the net work.
40. A force $F_x=4x+2$ (SI units) moves a particle from $x=0$ to $x=3\,\mathrm m$. Find the work done. If the particle has mass $2\,\mathrm{kg}$ and starts from rest and this is the net force, find its final speed.
41. A spring of constant $250\,\mathrm{N\,m^{-1}}$ is stretched from $0.04\,\mathrm m$ to $0.12\,\mathrm m$. Calculate work done by the spring and the change in elastic potential energy.
42. A motor raises a $200\,\mathrm{kg}$ load through $10\,\mathrm m$ in $20\,\mathrm s$ at constant speed. Calculate useful work, average power and energy transferred in kWh.
43. A stone is thrown vertically upwards with speed $14\,\mathrm{m\,s^{-1}}$. Using energy conservation, calculate the maximum height above the launch point and the speed at a height of $5\,\mathrm m$.
44. A $2\,\mathrm{kg}$ block slides from rest down a slope of vertical height $4\,\mathrm m$. The work done by friction is $-18\,\mathrm J$. Find the final kinetic energy and speed.
45. A $0.40\,\mathrm{kg}$ block on a smooth table is released from rest with a spring of constant $160\,\mathrm{N\,m^{-1}}$ compressed by $0.10\,\mathrm m$. Calculate the initial potential energy and the speed when the compression is $0.06\,\mathrm m$ and when it reaches zero.
46. A particle moves in the potential $U(x)=3x^2-12x+15$ in SI units. Obtain the force, find the equilibrium position and determine its nature.
47. A $1\,\mathrm{kg}$ particle moves in the potential $U(x)=4x^2$ with total energy $16\,\mathrm J$. Find the turning points and speed at $x=0$ and $x=1\,\mathrm m$.

### Essay Questions (12 Marks)

1. State and explain Newton's three laws of motion with examples. Explain the use of free-body diagrams and derive the equations of motion for two blocks connected by a light string and pulled along a smooth horizontal surface.
2. Explain force resolution and free-body diagrams for a block on an inclined plane. Derive the acceleration on a smooth plane and on a rough plane when sliding downwards. Obtain the relation between the angle of repose and the coefficient of static friction.
3. Explain the motion of two bodies connected over an ideal pulley. Derive the acceleration and tension in an Atwood machine. Also obtain the acceleration and tension when one mass lies on a smooth horizontal table and the other hangs vertically.
4. Explain centripetal acceleration and the role of centripetal force. Obtain the banking angle required for a vehicle moving on a curved road without relying on friction. Derive the maximum speed of a vehicle on a level circular road.
5. Define work and kinetic energy. Derive the work–energy theorem for constant and varying forces. Explain the force–position graph and obtain the expression for instantaneous power.
6. Explain gravitational and elastic potential energies. Derive their expressions near the Earth's surface and for an ideal spring. Discuss the conservation of mechanical energy in free fall and the motion of a block attached to a spring on a smooth surface.
7. Distinguish between conservative and nonconservative forces. Derive the relation between nonconservative work and change in mechanical energy. Explain mechanical energy conservation and solve a problem in which friction does work on a descending body.
8. Derive the relation between force and potential energy. Explain how a potential energy diagram determines the allowed regions of motion, turning points and speed. Discuss stable, unstable and neutral equilibrium with diagrams.
9. A $6\,\mathrm{kg}$ body rests on a rough plane inclined at $30^\circ$. Its coefficients of static and kinetic friction are $0.45$ and $0.25$. Draw the free-body diagram, determine whether it slides, calculate its acceleration, and find its speed and the work done by friction after sliding $4\,\mathrm m$ from rest. Verify the result using the work–energy theorem.
10. A $2\,\mathrm{kg}$ block starts from rest at a height of $3\,\mathrm m$, slides down a smooth slope, and compresses an initially unstretched horizontal spring of constant $200\,\mathrm{N\,m^{-1}}$ on a smooth surface. Calculate its speed at the bottom, its maximum spring compression and its speed at a compression of $0.40\,\mathrm m$. Explain the energy changes during the motion.
