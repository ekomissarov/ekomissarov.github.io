+++
title = 'Nonparametric Tests, Bootstrap, and Goodness of Fit'
date = 2026-12-11T00:00:00+01:00
draft = false
description = 'Review notes on sign and rank tests, empirical CDFs, bootstrap intervals, and goodness-of-fit tests, with their assumptions and limitations.'
tags = ['Statistics', 'Hypothesis Testing', 'Bootstrap', 'Review Notes']
ShowToc = true
+++

Rank tests, bootstrap intervals, and goodness-of-fit tests answer different questions. These review notes bring their assumptions and interpretations together, from signs and ranks to empirical distributions and model checks.

## Choosing a Method and Checking Assumptions

Nonparametric methods do not require a specific parametric family, but they still rely on structural assumptions. Throughout, observations are assumed to be i.i.d.; for paired data, pairs are independent, while dependence within a pair is allowed. Some exact null distributions require continuity, and interpreting signed ranks as a test of location requires symmetry.

| Task | Method | Key considerations for interpretation |
| :--- | :--- | :--- |
| Test a median without assuming symmetry | Sign test | Probability mass at the reference value and treatment of ties |
| Test the center of a symmetric distribution or of paired differences | Wilcoxon signed-rank test | Symmetry, zero differences, and ties |
| Compare two independent samples using ranks | Mann–Whitney / Wilcoxon rank-sum test | Equal distributions under $H_0$; a location-shift model for conclusions about medians |
| Approximate an estimator's distribution and construct a CI | Bootstrap | Resampling scheme and regularity of the estimator |
| Compare a distribution with a model or compare distributions across groups | Goodness-of-fit / homogeneity tests | Continuity, parameter estimation, and grouping |

“Goodness-of-fit testing” describes a distributional testing task, rather than a separate class opposed to parametric and nonparametric methods. Skewness, outliers, or a small $n$ do not, by themselves, justify choosing an arbitrary nonparametric test.

## Sign Test

For $H_0:m=m_0$, count positive deviations:

$$
S=\sum_{i=1}^n\mathbb I(X_i>m_0).
$$

If $m_0$ is a median and $P(X=m_0)=0$, then $P(X>m_0)=1/2$ and

$$
S\sim\operatorname{Bin}(n,1/2)\quad\text{under }H_0.
$$

Large values of $S$ support a right-sided alternative; small values support a left-sided alternative. For example, the right-sided $p$-value is $P\{\operatorname{Bin}(n,1/2)\ge s_{\mathrm{obs}}\}$. Because of discreteness, an exact nonrandomized test may have an actual size below $\alpha$.

**Ties at the reference value change the problem.** For an arbitrary distribution, “$m_0$ is a median” means

$$
P(X\lt m_0)\le1/2,\qquad P(X>m_0)\le1/2.
$$

This does not guarantee equal probabilities of positive and negative signs. For a right-sided test, retain all $n$ observations, count ties as failures, and use the right tail of $\operatorname{Bin}(n,1/2)$: this calibration is conservative. For a left-sided test, analogously count $\#\{X_i\lt m_0\}$.

**Paired data:** form $D_i=X_i-Y_i$ and compare the differences with zero. Distinguish between:

- $H_0:P(D>0)=1/2$: zero changes remain failures, and the number of trials is the original $n$;
- $H_0:P(D>0\mid D\ne0)=1/2$: zero changes are excluded, and conditional on $n_{\mathrm{eff}}=\#\{D_i\ne0\}$, use $\operatorname{Bin}(n_{\mathrm{eff}},1/2)$.

The second hypothesis concerns the balance of directions among observations that changed; for discrete data, it is not equivalent to “zero is a median.” The sign test ignores the magnitudes of deviations and does not test whether the mean is zero.

## Rank Tests

Tied values receive the average of the ranks they occupy. Ranks preserve order, but not the original distances between values.

### Wilcoxon Signed-Rank Test

For one sample, let $D_i=X_i-m_0$; for paired data, let $D_i=X_i-Y_i$. Within a model of symmetric distributions, the test concerns the location of the center: under $H_0$, the distribution of $D$ is symmetric about zero.

In the version considered here, zero differences $D_i$ are excluded **before ranking**; henceforth, $n$ denotes the number of nonzero differences. Let $r_i=R(\lvert D_i\rvert)$. Use the sum of signed ranks:

$$
W=\sum_{i=1}^n\operatorname{sgn}(D_i)r_i.
$$

Under $H_0$, conditional on the absolute differences, the signs are independent and equally likely. Enumerating the $2^n$ sign combinations gives the exact conditional distribution, including when ties occur. In particular,

$$
E_0(W\mid\lvert D_1\rvert,\ldots,\lvert D_n\rvert)=0,
\qquad
\operatorname{Var}_0(W\mid\lvert D_1\rvert,\ldots,\lvert D_n\rvert)=\sum_i r_i^2.
$$

Without ties, the ranks are $1,\ldots,n$, so

$$
\operatorname{Var}_0(W)=\frac{n(n+1)(2n+1)}6,
\qquad
\frac{W}{\sqrt{n(n+1)(2n+1)/6}}\xrightarrow{d}N(0,1).
$$

Standard tables for untied ranks cannot automatically be used with average ranks. Other conventions for handling zeros also require the corresponding calibration. Without symmetry, this test cannot be interpreted as a general test of the median.

### Mann–Whitney Test for Independent Samples

For independent samples of sizes $n_X,n_Y$, the null hypothesis is $H_0:F_X=F_Y$. Pool the data, let $N=n_X+n_Y$, and calculate

$$
R_X=\sum_{i=1}^{n_X}R(X_i),\qquad
U_X=R_X-\frac{n_X(n_X+1)}2.
$$

Large values of $R_X$ and $U_X$ indicate that higher values tend to occur in $X$. Under $H_0$, group labels are exchangeable: the exact conditional distribution is obtained from the $\binom{N}{n_X}$ assignments of group labels to the pooled observations. With ties, permutation calibration must use the observed ranks.

Without ties:

$$
E_0(R_X)=\frac{n_X(N+1)}2,\qquad
\operatorname{Var}_0(R_X)=\frac{n_Xn_Y(N+1)}{12}.
$$

As both sample sizes grow with comparable proportions, the standardized rank sum admits a normal approximation; ties require a variance correction.

Interpreting the result as a test of a difference in medians requires additional assumptions, such as distributions with the same shape that differ only by a location shift:

$$
F_Y(x)=F_X(x-\Delta),\qquad H_0:\Delta=0.
$$

Without such a model, rejection does not specifically establish a difference in medians or means. The test is also not guaranteed to detect every difference in distributional shape.

## Empirical Cumulative Distribution Function

The ECDF estimates the unknown $F$ by the proportion of observations not exceeding $x$:

$$
\hat F_n(x)=\frac1n\sum_{i=1}^n\mathbb I(X_i\le x).
$$

The jump at a value occurring $r$ times equals $r/n$. For a discrete distribution, jumps need not disappear: they approximate the jumps of $F$ itself.

For a fixed $x$:

$$
n\hat F_n(x)\sim\operatorname{Bin}(n,F(x)),\qquad
E[\hat F_n(x)]=F(x),\qquad
\operatorname{Var}[\hat F_n(x)]=\frac{F(x)(1-F(x))}{n}.
$$

Pointwise consistency follows from the law of large numbers. The **Glivenko–Cantelli theorem** strengthens this to almost sure uniform convergence:

$$
\sup_{x\in\mathbb R}\lvert\hat F_n(x)-F(x)\rvert\xrightarrow{\mathrm{a.s.}}0.
$$

### Pointwise Interval and Simultaneous Band

For a fixed $x$ with $0\lt F(x)\lt 1$:

$$
\frac{\sqrt n\,[\hat F_n(x)-F(x)]}{\sqrt{F(x)(1-F(x))}}
\xrightarrow{d}N(0,1).
$$

This gives the pointwise Wald interval:

$$
\hat F_n(x)\pm z_{1-\alpha/2}
\sqrt{\frac{\hat F_n(x)(1-\hat F_n(x))}{n}}.
$$

Coverage can be poor when counts are small; when $\hat F_n(x)=0$ or $1$, the interval collapses to a point. Clipping to $[0,1]$ does not repair coverage. Alternatives include Wilson and Clopper–Pearson binomial intervals. If the true $F(x)=0$ or $1$, however, the ECDF at that point equals it almost surely.

A collection of pointwise intervals does not provide simultaneous coverage of the entire function. The **Dvoretzky–Kiefer–Wolfowitz (DKW) inequality** gives

$$
P\!\left(\sup_x\lvert\hat F_n(x)-F(x)\rvert>\varepsilon\right)
\le2e^{-2n\varepsilon^2}.
$$

With $\varepsilon_\alpha=\sqrt{\log(2/\alpha)/(2n)}$, the band

$$
\left[\max\{0,\hat F_n(x)-\varepsilon_\alpha\},\;
\min\{1,\hat F_n(x)+\varepsilon_\alpha\}\right],\qquad x\in\mathbb R,
$$

covers the entire $F$ with probability at least $1-\alpha$. These ECDF properties do not require finite moments of the original $X$: the indicators are bounded.

## Bootstrap

For a closer look at resampling and interval construction, see [The Bootstrap and Statistical Uncertainty](/posts/bootstrap-distributions-confidence-intervals-and-limitations/).

### Resampling Scheme and Error Distribution

For an estimator $\hat\theta=T(X_1,\ldots,X_n)$, replace the unknown $F$ with the empirical distribution. Independently generate $B$ samples **with replacement** from the original data, each of size $n$, and obtain $\hat\theta^{*(1)},\ldots,\hat\theta^{*(B)}$.

The bootstrap distribution is conditional on the original data. The central analogy is

$$
\hat\theta-\theta
\quad\longleftrightarrow\quad
\hat\theta^*-\hat\theta.
$$

Let $q_p^*$ denote the empirical quantile at level $p$ of the bootstrap estimates.

| Interval with nominal confidence level $1-\alpha$ | Endpoints |
| :--- | :--- |
| Percentile, Efron | $[q_{\alpha/2}^*,\;q_{1-\alpha/2}^*]$ |
| Basic, reverse percentile, Hall | $[2\hat\theta-q_{1-\alpha/2}^*,\;2\hat\theta-q_{\alpha/2}^*]$ |

The basic interval is obtained by inverting an inequality for the estimation error, so the **upper quantile is subtracted to obtain the lower endpoint**. Centering alone does not eliminate estimator bias or guarantee correct coverage.

### Studentized Interval

Re-estimate the standard error in each bootstrap sample and calculate

$$
t^{*(b)}=\frac{\hat\theta^{*(b)}-\hat\theta}{\widehat{\mathrm{se}}^{*(b)}}.
$$

If $t_p^*$ is a quantile of these values and $\widehat{\mathrm{se}}$ is the standard error estimated from the original data, then

$$
\mathrm{CI}_{\mathrm{bootstrap}\text{-}t}
=\left[\hat\theta-t_{1-\alpha/2}^*\widehat{\mathrm{se}},\;
\hat\theta-t_{\alpha/2}^*\widehat{\mathrm{se}}\right].
$$

A symmetric version uses the quantile $c_{1-\alpha}^*$ of the distribution of $\lvert t^*\rvert$ and the interval $\hat\theta\pm c_{1-\alpha}^*\widehat{\mathrm{se}}$. These are bootstrap quantiles, not automatically quantiles of Student's distribution.

Under regularity conditions, studentization can improve the order of coverage accuracy. A complex standard-error estimator may require an inner bootstrap; zero or unstable standard errors require an explicit solution rather than silently discarding replicates.

### Applicability and Limitations

- Ordinary resampling of individual observations assumes i.i.d. data. For paired data, resample whole pairs; for temporal dependence, use an appropriate block scheme. In regression with i.i.d. rows, whole rows $(X_i,Y_i)$ can be resampled; resampling columns independently destroys their dependence. Residual bootstrap requires its own error-model assumptions.
- For the mean, finite nonzero variance is important; for a fixed quantile, a positive continuous density near that quantile is typically required. Few observations in the tail provide a poor basis for estimating a tail quantile. Ordinary bootstrap can be inconsistent for the maximum and other extreme statistics.
- Estimator bias, skewness of its sampling distribution, and coverage error are different properties. None of these intervals is universally superior.
- Increasing $B$ reduces Monte Carlo error, but does not increase the original $n$, eliminate selection bias, or repair an inconsistent scheme.
- Hypothesis testing requires approximating the distribution **under $H_0$**, or justifying the use of a centered or studentized quantity. Ordinary resampling without accounting for the null hypothesis does not automatically yield a test.

For a particular original observation index, the probability of being absent from a bootstrap sample is $(1-1/n)^n$. If $K$ is the number of original indices included at least once, then

$$
E[K]=n\left[1-\left(1-\frac1n\right)^n\right],\qquad
\frac{E[K]}n\longrightarrow1-e^{-1}\approx0.632.
$$

The expected fraction of out-of-bag observations tends to $e^{-1}\approx0.368$. These counts refer to **indices**, even when values coincide; the fractions in a particular resample are random.

## ECDF-Based Tests

[Explore what different goodness-of-fit tests notice](/visualizations/goodness-of-fit/): compare Kolmogorov–Smirnov, Cramér–von Mises, and Anderson–Darling on the same sample, with a shared significance level and Monte Carlo p-values. The interactive is available in English and Russian.

### One-Sample Kolmogorov–Smirnov Test

For $H_0:F=F_0$, use the largest **vertical** discrepancy at the same $x$:

$$
D_n=\sup_x\lvert\hat F_n(x)-F_0(x)\rvert.
$$

If $F_0$ is continuous and fully specified in advance, then under $H_0$

$$
\sqrt n\,D_n\xrightarrow{d}K,\qquad
P(K\le t)=1-2\sum_{k=1}^{\infty}(-1)^{k-1}e^{-2k^2t^2},\quad t>0.
$$

For $t\le0$, the CDF is zero. Asymptotically, reject $H_0$ if $\sqrt nD_n>K_{1-\alpha}$. The exact distribution at finite $n$ depends on $n$; the limiting distribution $K$ does not.

**Fitting parameters changes the calibration.** For $F_0(\cdot;\hat\theta)$ fitted to the same sample, standard Kolmogorov critical values are not valid; this applies to both the normal and exponential families. Use an appropriate Lilliefors test or a parametric bootstrap with refitting in each simulation. For discrete $F_0$, the statistic remains meaningful, but requires a suitable exact or simulation-based calibration.

### Cramér–von Mises and Anderson–Darling Tests

These statistics integrate the squared discrepancy with respect to the null distribution:

$$
W_n^2=n\int_{-\infty}^{\infty}(\hat F_n-F_0)^2\,dF_0,
\qquad
A_n^2=n\int_{0\lt F_0\lt 1}\frac{(\hat F_n-F_0)^2}{F_0(1-F_0)}\,dF_0.
$$

When a density exists, $dF_0(x)=f_0(x)\,dx$. This is not the ordinary area between the curves. Anderson–Darling gives greater relative weight to the tails; it does not guarantee detection of every small tail discrepancy. Tables and $p$-values must match the normalization, null model, and parameter-estimation procedure.

### Two-Sample Kolmogorov–Smirnov Test

For two independent samples, each containing i.i.d. observations, test $H_0:F_X=F_Y$:

$$
D_{n_X,n_Y}=\sup_x\lvert\hat F_{n_X}(x)-\hat F_{n_Y}(x)\rvert.
$$

If the common CDF is continuous and **both** sample sizes grow,

$$
\sqrt{\frac{n_Xn_Y}{n_X+n_Y}}\,D_{n_X,n_Y}\xrightarrow{d}K.
$$

The test concerns equality of the entire distributions, not just their means or medians. Discrete data and ties require an appropriate calibration.

## Pearson's Chi-Squared Test

### Goodness of Fit to a Model

Choose a finite, fixed partition $B_1,\ldots,B_s$ covering the entire support. Let $n_j$ be the observed count and $p_j(\theta)=P_\theta(X\in B_j)$, with $\sum_jp_j=1$. For infinite support, include the tail in a pooled cell, even if some values were not observed.

$$
Q=\sum_{j=1}^s\frac{[n_j-np_j(\hat\theta)]^2}{np_j(\hat\theta)}.
$$

Under $H_0$ and standard regularity conditions,

$$
Q\xrightarrow{d}\chi^2_{s-k-1}.
$$

Here, $k$ is the number of independent parameters identifiable from the cells and estimated by **grouped maximum likelihood using those same cells**, or by minimum $\chi^2$ estimation. The result requires positive cell probabilities, a smooth model, an interior true parameter, rank $k$ of the cell-probability Jacobian, and $s-k-1>0$. For a fully specified model, $k=0$.

Consistency of an arbitrary $\hat\theta$ is not enough. Maximum likelihood based on the original observations and maximum likelihood after grouping may differ and need not yield the same limiting distribution of $Q$. An alternative is parametric simulation that reproduces the entire fitting and grouping procedure.

The test is right-sided: reject when $Q>\chi^2_{1-\alpha,s-k-1}$. A practical guideline is an expected count of at least $5$ in every cell; this is a heuristic, not an exact condition of the theorem. For sparse data, combine categories or use an appropriate simulation-based calibration.

**Grouping loses information.** If different distributions assign identical probabilities to all chosen cells, the test cannot distinguish them. For continuous data, Pearson's test is valid after binning, but the choice of bins affects power. This does not imply that the test is generally inconsistent for categorical data.

### Homogeneity Across Several Samples

For $r$ independent groups and $s$ common categories, let $O_{ij}$ be the cell count, $R_i$ the row total, $C_j$ the column total, and $N$ the overall sample size. Under $H_0$, category probabilities are the same in all groups:

$$
\hat p_j=\frac{C_j}{N},\qquad
E_{ij}=\frac{R_iC_j}{N},\qquad
Q=\sum_{i=1}^r\sum_{j=1}^s\frac{(O_{ij}-E_{ij})^2}{E_{ij}}
\xrightarrow{d}\chi^2_{(r-1)(s-1)}.
$$

For two groups, the degrees of freedom equal $s-1$. The asymptotic result assumes positive common category probabilities and increasing group sizes with positive limiting proportions; at finite sample sizes, expected counts matter. The common probabilities are estimated from the data, and this is already reflected in the degrees of freedom.

Failure to reject a goodness-of-fit or homogeneity null means there is insufficient evidence to reject the corresponding $H_0$; it does not prove that the model is true, that distributions are equal, or that no practically important difference exists.
