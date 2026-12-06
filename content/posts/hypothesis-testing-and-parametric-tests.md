+++
title = 'Statistical Hypothesis Testing and Parametric Tests'
date = 2026-12-06T00:00:00+01:00
draft = false
description = 'Review notes on hypotheses, p-values, errors and power, parametric tests for proportions, means and variances, and sample-size planning.'
tags = ['Probability', 'Statistics', 'Review Notes']
ShowToc = true
+++

*Statistics Review Notes · Part 7*

These notes revisit hypothesis testing, Type I and Type II errors, power, and parametric tests for proportions, means, and variances. They continue [Confidence Intervals: Exact and Asymptotic](/posts/confidence-intervals-exact-and-asymptotic/).

## Hypotheses and the Testing Procedure

A statistical hypothesis is a statement about the distribution of the data or its parameters. The null hypothesis specifies a set $\Theta_0$, and the alternative specifies $\Theta_1$:

$$
H_0:\theta\in\Theta_0,\qquad H_1:\theta\in\Theta_1.
$$

A simple hypothesis fully specifies the distribution of the data; a composite hypothesis allows several distributions. For example, $H_0:\mu=\mu_0$ for a normal sample with unknown variance is a composite hypothesis.

1. Before analyzing the data, choose $H_0$, the direction of $H_1$, and the significance level $\alpha$.
2. Choose a statistic $T(X)$ and justify its distribution under $H_0$.
3. Specify the rejection region $C_\alpha$ or the corresponding $p$-value.
4. Calculate $t_{\mathrm{obs}}$; reject $H_0$ if $t_{\mathrm{obs}}\in C_\alpha$, and otherwise fail to reject it.

Typical alternatives are $\theta\ne\theta_0$, $\theta>\theta_0$, and $\theta\lt \theta_0$. The direction must not be chosen from the sign of an effect already observed. For a one-sided composite null $H_0$, such as $\theta\le\theta_0$, calibration at the boundary is valid if the rejection probability is maximized there over the entire null parameter space.

Parametric tests rely on a specified parametric family; nonparametric tests do not require such a restrictive specification but still have assumptions. Goodness-of-fit testing concerns agreement with a distribution or family: it describes a task, rather than a third mutually exclusive class of tests. If model parameters are estimated from the same sample, this must be accounted for when calibrating the goodness-of-fit test.

## Errors and Power

[Explore Type I and Type II errors and statistical power](/visualizations/error-power/). Change the sample size, effect, and significance level to compare rejection regions under the null and alternative distributions.

For a fixed test, write

$$
a(\theta)=P_\theta(T\in C_\alpha),\qquad
\beta(\theta)=P_\theta(T\notin C_\alpha).
$$

| True parameter | Fail to reject $H_0$ | Reject $H_0$ |
| :--- | :--- | :--- |
| $\theta\in\Theta_0$ | Correct decision, $1-a(\theta)$ | Type I error, $a(\theta)$ |
| $\theta\in\Theta_1$ | Type II error, $\beta(\theta)$ | Correct decision, power $1-\beta(\theta)$ |

The chosen level $\alpha$ and the actual Type I error probability are different quantities. A test of level $\alpha$ satisfies

$$
\alpha_{\mathrm{act}}
=\sup_{\theta\in\Theta_0}a(\theta)\le\alpha.
$$

Exact procedures provide control at finite sample sizes under the assumed model. Discreteness can make the actual size smaller than $\alpha$. Asymptotic tests provide control in the limit; at finite $n$, the error probability may exceed the nominal level.

Power is calculated at a **specific alternative**. A consistent test satisfies

$$
P_\theta(T\in C_{\alpha,n})\longrightarrow1
\qquad\text{for each fixed }\theta\in\Theta_1.
$$

For fixed distributions, moving an upper rejection threshold to the right reduces the Type I error probability and increases the Type II error probability. Increasing the sample size can improve power while maintaining the level, but monotonicity in $n$ is not guaranteed for every test: discrete tests can exhibit local decreases.

**Boundary case.** For i.i.d. $\operatorname{Bernoulli}(p)$ observations under $H_0:p=1$, the rule “reject if at least one zero is observed” gives $\alpha_{\mathrm{act}}=0$, $\beta(p)=p^n$, and power $1-p^n$. When $0\lt p_0\lt 1$, every finite binary sequence has positive probability under $H_0:p=p_0$, so zero Type I error at finite $n$ is no longer compatible with positive power.

## Rejection Regions and p-values

[Explore p-values under three alternatives](/visualizations/p-value-tests/). Move the observed statistic to compare upper-tailed, lower-tailed, and two-sided p-values under a standard normal null distribution.

A $p$-value is the probability, under $H_0$, of obtaining a value of the chosen statistic at least as extreme as the observed value, as defined by the test. If the distribution under $H_0$ depends on unknown parameters, their effect on calibration must be accounted for.

Suppose the statistic has a continuous cumulative distribution function $G_0$ under $H_0$, and $c_q=G_0^{-1}(q)$ is the quantile defined by **cumulative probability from the left**. If larger values of $T$ correspond to larger values of the parameter being tested:

| Alternative | Rejection region | $p$-value |
| :--- | :--- | :--- |
| Upper-tailed | $T\ge c_{1-\alpha}$ | $1-G_0(t_{\mathrm{obs}})$ |
| Lower-tailed | $T\le c_\alpha$ | $G_0(t_{\mathrm{obs}})$ |
| Two-sided, equal-tailed | $T\le c_{\alpha/2}$ or $T\ge c_{1-\alpha/2}$ | $\min\{1,\,2\min[G_0(t_{\mathrm{obs}}),\,1-G_0(t_{\mathrm{obs}})]\}$ |

For $Z$ and $t$ statistics whose null distributions are symmetric about zero, the two-sided formula simplifies to

$$
p=P_{H_0}\!\left(\lvert T\rvert\ge\lvert t_{\mathrm{obs}}\rvert\right)
=2\left[1-G_0\!\left(\lvert t_{\mathrm{obs}}\rvert\right)\right].
$$

The $\chi^2$ and $F$ distributions are not symmetric about zero, so the absolute-value rule does not apply to them. Discrete tests can use different definitions of a two-sided $p$-value; continuous-case formulas cannot be transferred automatically.

**Decision:** reject $H_0$ when $p\le\alpha$; when $p>\alpha$, fail to reject it. A $p$-value is not the probability that $H_0$ is true. Failure to reject does not establish the absence of an effect or equivalence; rejection does not determine the effect's magnitude or practical importance. Causal inference requires an appropriate study design.

Below, $z_q$, $t_{q,\nu}$, $\chi^2_{q,\nu}$, and $F_{q,\nu_1,\nu_2}$ denote quantiles defined by cumulative probability from the left. At $\alpha=0.05$, the normal critical values are approximately $1.645$ for an upper-tailed test and $\pm1.96$ for a two-sided test.

## Tests for Proportions

### One Proportion

For i.i.d. $X_i\sim\operatorname{Bernoulli}(p)$, consider $H_0:p=p_0$, where $0\lt p_0\lt 1$:

$$
\hat p=\frac1n\sum_iX_i,\qquad
Z=\frac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}
\xrightarrow{d}N(0,1)\quad\text{under }H_0.
$$

The variance in the denominator is calculated **under the null hypothesis**. A common guideline for the normal approximation is $np_0\ge10$ and $n(1-p_0)\ge10$, but this does not guarantee level control. The exact binomial test uses $\sum_iX_i\sim\operatorname{Binomial}(n,p_0)$ under $H_0$; it differs from Fisher's exact test for a $2\times2$ table.

### Two Independent Proportions

For independent Bernoulli samples of sizes $n_1,n_2$, under $H_0:p_1=p_2$:

$$
\hat p_{\mathrm{pool}}
=\frac{n_1\hat p_1+n_2\hat p_2}{n_1+n_2},
\qquad
Z=\frac{\hat p_1-\hat p_2}
{\sqrt{\hat p_{\mathrm{pool}}(1-\hat p_{\mathrm{pool}})(1/n_1+1/n_2)}}
\xrightarrow{d}N(0,1).
$$

This is a score test using a pooled estimate of the common proportion under $H_0$. The Wald test estimates the variances separately; it is also asymptotically valid under its assumptions but has different finite-sample properties. The normal approximation requires sufficiently large expected numbers of successes and failures in each group. The statistic above is undefined when $\hat p_{\mathrm{pool}}=0$ or $1$.

For example, $50/100$ and $60/100$ give $Z\approx-1.421$. The one-sided $p\approx0.0776$, and the two-sided $p\approx0.1552$: equality of the proportions is not rejected at $\alpha=0.05$.

### Two Paired Proportions

Each pair contains binary outcomes before and after; pairs are independent and identically distributed across subjects.

| Before / After | $1$ | $0$ |
| :--- | :--- | :--- |
| $1$ | $a$ | $b$ |
| $0$ | $c$ | $d$ |

With $n=a+b+c+d$, the difference in proportions is $(b-c)/n$. McNemar's test uses the discordant pairs $b$ and $c$. For $m=b+c$ large enough for the normal approximation, under $H_0:p_{\mathrm{before}}=p_{\mathrm{after}}$:

$$
Z_{\mathrm{pair}}=\frac{b-c}{\sqrt m}\stackrel{a}{\sim}N(0,1),
\qquad
Q=Z_{\mathrm{pair}}^2\stackrel{a}{\sim}\chi^2_1.
$$

One version of the continuity correction for the two-sided test is

$$
Q_{\mathrm{cc}}
=\frac{\left[\max\{\lvert b-c\rvert-1,\,0\}\right]^2}{m}.
$$

Compare it with $\chi^2_{1-\alpha,1}$. For small $m$, use the exact conditional binomial test: under $H_0$, conditional on $m$, the number of transitions in one direction follows $\operatorname{Binomial}(m,0.5)$. If $m=0$, the formulas with $m$ in the denominator do not apply; the exact test is assigned $p=1$. The asymptotic approximation depends on the number of **discordant pairs**, not just the total sample size $n$.

## Tests for Means

Write the sample variance with Bessel's correction as

$$
s^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2,\qquad n\ge2.
$$

### One Mean

For $H_0:\mu=\mu_0$:

| Assumptions | Statistic | Distribution under $H_0$ |
| :--- | :--- | :--- |
| i.i.d. normal observations, known $\sigma^2>0$ | $Z=(\bar X-\mu_0)/(\sigma/\sqrt n)$ | Exactly $N(0,1)$ |
| i.i.d. normal observations, unknown $\sigma^2>0$ | $T=(\bar X-\mu_0)/(s/\sqrt n)$ | Exactly $t_{n-1}$ |
| i.i.d., $0\lt \sigma^2\lt \infty$, $n\to\infty$ | $Z=(\bar X-\mu_0)/(s/\sqrt n)$ | Asymptotically $N(0,1)$ |

The last row does not require normally distributed data: it relies on the CLT and the consistency of $s$. With heavy tails, convergence to the approximation can be slow. The absence of visible outliers does not replace finite variance and independence.

### Two Independent Means

The samples are independent of each other, with i.i.d. observations within each group. Let $\widehat\Delta=\bar X-\bar Y$; consider $H_0:\mu_X-\mu_Y=0$.

| Assumptions | Statistic | Distribution under $H_0$ |
| :--- | :--- | :--- |
| Normal samples, known variances | $\widehat\Delta/\sqrt{\sigma_X^2/n_1+\sigma_Y^2/n_2}$ | Exactly $N(0,1)$ |
| Normal samples, unknown equal variances | $\widehat\Delta/[s_p\sqrt{1/n_1+1/n_2}]$ | Exactly $t_{n_1+n_2-2}$ |
| Normal samples, unknown variances without assuming equality | $T_W=\widehat\Delta/\sqrt{s_X^2/n_1+s_Y^2/n_2}$ | Approximately $t_{\nu_W}$ |
| Finite positive variances, $n_1,n_2\to\infty$ | $\widehat\Delta/\sqrt{s_X^2/n_1+s_Y^2/n_2}$ | Asymptotically $N(0,1)$ |

All normal models assume positive variances. Estimating the variances requires $n_1,n_2\ge2$. The pooled variance is

$$
s_p^2=\frac{(n_1-1)s_X^2+(n_2-1)s_Y^2}{n_1+n_2-2}.
$$

The Welch–Satterthwaite degrees of freedom are

$$
\nu_W=
\frac{(s_X^2/n_1+s_Y^2/n_2)^2}
{(s_X^2/n_1)^2/(n_1-1)+(s_Y^2/n_2)^2/(n_2-1)}.
$$

Noninteger degrees of freedom are valid. Welch's test does not require first establishing that the variances differ; even with normal data, its approximation is generally not exact.

### Paired Means

[Explore paired design and correlation](/visualizations/paired-design/). Change the within-pair correlation to compare the variance of differences and the power of a paired test with a design using two independent groups.

Use the differences $D_i=X_i-Y_i$. Pairs are independent and identically distributed across subjects; dependence within a pair is accounted for through $s_D$:

$$
\bar D=\bar X-\bar Y,\qquad
T_{\mathrm{pair}}=\frac{\bar D-\Delta_0}{s_D/\sqrt n}.
$$

For $n\ge2$, under $H_0:E[D_i]=\Delta_0$, i.i.d. normal differences with positive variance give an exact $t_{n-1}$ distribution. With nonnormal differences of finite positive variance, the statistic is only asymptotically standard normal. Normality of each measurement separately does not replace normality of the differences for the exact result.

## Tests for Variances

### One Variance

For i.i.d. $X_i\sim N(\mu,\sigma^2)$ and $H_0:\sigma^2=\sigma_0^2>0$:

| Mean | Sum of squares $Q$ | Degrees of freedom $\nu$ |
| :--- | :--- | :--- |
| Known $\mu$ | $\sum_i(X_i-\mu)^2$ | $n$ |
| Unknown $\mu$ | $\sum_i(X_i-\bar X)^2=(n-1)s^2$ | $n-1$ |

In both cases,

$$
V=\frac Q{\sigma_0^2}\sim\chi^2_\nu\quad\text{under }H_0.
$$

For the alternative $\sigma^2>\sigma_0^2$, reject when $V\ge\chi^2_{1-\alpha,\nu}$; for $\sigma^2\lt \sigma_0^2$, reject when $V\le\chi^2_{\alpha,\nu}$. The two-sided equal-tailed test uses the boundaries $\chi^2_{\alpha/2,\nu}$ and $\chi^2_{1-\alpha/2,\nu}$.

### Two Independent Variances

For independent normal i.i.d. samples with positive variances, under $H_0:\sigma_X^2=\sigma_Y^2$:

$$
F=\frac{s_X^2}{s_Y^2}\sim F_{n_1-1,n_2-1},\qquad n_1,n_2\ge2.
$$

Fix the numerator and denominator in advance. The alternative $\sigma_X^2>\sigma_Y^2$ corresponds to the upper tail, and $\sigma_X^2\lt \sigma_Y^2$ to the lower tail. For a two-sided alternative, reject when

$$
F\le F_{\alpha/2,n_1-1,n_2-1}
\quad\text{or}\quad
F\ge F_{1-\alpha/2,n_1-1,n_2-1}.
$$

These $\chi^2$ and $F$ tests are exact under the normal model and sensitive to departures from it, even in large samples. Failure to reject a normality test does not establish this assumption.

[Explore the robustness of t and chi-square tests](/visualizations/robustness-t-chi-square/). Compare Type I error rates for standardized normal, gamma, and heavy-tailed t samples as the sample size grows.

## Power and Sample Size for One Proportion

[Explore power and sample size for one proportion](/visualizations/power-heatmap/). Compare the normal approximation with an exact binomial test and find the first sample size on the chart that reaches 80% power for a selected effect.

Consider the upper-tailed $Z$-test of $H_0:p=p_0$ against $p>p_0$. At a specific $p_a>p_0$, where $0\lt p_0\lt p_a\lt 1$, write

$$
\sigma_0=\sqrt{\frac{p_0(1-p_0)}n},\qquad
\sigma_a=\sqrt{\frac{p_a(1-p_a)}n}.
$$

The normal approximation gives

$$
\beta(p_a)\approx
\Phi\!\left(\frac{p_0+\sigma_0z_{1-\alpha}-p_a}{\sigma_a}\right),
\qquad
\operatorname{Power}(p_a)=1-\beta(p_a).
$$

For a target Type II error probability $\beta$, with the usual choice $0\lt \alpha,\beta\lt 0.5$:

$$
n\approx
\left(
\frac{\sqrt{p_0(1-p_0)}\,z_{1-\alpha}
+\sqrt{p_a(1-p_a)}\,z_{1-\beta}}
{p_a-p_0}
\right)^2.
$$

For a two-sided test with $z=z_{1-\alpha/2}$, power accounts for both tails:

$$
\beta(p_a)\approx
\Phi\!\left(\frac{p_0+\sigma_0z-p_a}{\sigma_a}\right)
-\Phi\!\left(\frac{p_0-\sigma_0z-p_a}{\sigma_a}\right).
$$

Simply replacing $z_{1-\alpha}$ with $z_{1-\alpha/2}$ and the denominator with $\lvert p_a-p_0\rvert$ in the formula for $n$ neglects the tail opposite to the direction of the effect. For the full normal approximation, solve for $n$ numerically.

Round the calculated sample size up. This plans **one Bernoulli sample against a fixed $p_0$**; it is not a sample-size formula for the two groups of an A/B test. When needed, check the actual level and power using the binomial distribution; for strict level control, choose an exact rejection region and a suitable sample size.
