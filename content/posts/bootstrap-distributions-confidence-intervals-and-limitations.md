+++
title = 'The Bootstrap and Statistical Uncertainty'
date = 2026-12-11T00:00:00+01:00
draft = false
description = 'How bootstrap resampling approximates statistical uncertainty, how percentile, basic, and bootstrap-t intervals work, and when the approximation fails.'
tags = ['Probability', 'Statistics', 'Bootstrap', 'Review Notes']
ShowToc = true
+++

A sample mean, median, or quantile varies from one sample to another. To assess the precision of an estimate, we need to understand how much it would fluctuate if the data were collected again. Sometimes the sampling distribution can be derived analytically. For complex statistics, this can be difficult.

**The bootstrap** replaces repeated data collection with a computational experiment: new samples are repeatedly drawn from the available sample, and the statistic of interest is recalculated for each one. The resulting distribution can be used to approximate standard errors, construct confidence intervals, and calibrate statistical tests.

The validity of this approximation depends on two things: how well the resampling scheme reproduces the structure of the original data, and whether the statistic of interest admits a valid bootstrap approximation.

## Replacing the Unknown Distribution with the Empirical Distribution

Suppose the observations are independent and identically distributed:

$$
X_1,\dots,X_n\overset{\mathrm{i.i.d.}}{\sim}F.
$$

An estimate $\hat\theta=T(X_1,\dots,X_n)$ of an unknown parameter $\theta$ has been calculated from these data. Repeating the experiment would mean drawing a new sample from $F$ and recalculating $\hat\theta$. But $F$ itself is unknown.

The ordinary nonparametric bootstrap replaces it with the empirical distribution:

$$
\hat F_n(x)=\frac1n\sum_{i=1}^n\mathbb{I}(X_i\le x).
$$

Each original observation index is assigned probability $1/n$. An independent sample from $\hat F_n$ is therefore equivalent to randomly drawing $n$ elements from the original sample **with replacement**. One element may appear several times, while another may not appear at all.

This is the plug-in principle: the unknown distribution is replaced by its estimate, and the sampling distribution of interest is then approximated by simulation. The bootstrap distribution is conditional on the data already observed. It is not identical to the true sampling distribution under repeated data collection.

## How Resampling Works

[Watch a bootstrap distribution take shape](/visualizations/bootstrap-resampling/). Follow each resampled observation back to its original index, then add 1,000 replicates to build the distribution.

A single bootstrap replicate is obtained in two steps:

1. Independently draw $n$ observations from the original data with replacement.
2. Calculate the same statistic on the resulting sample as on the original sample.

After $B$ repetitions, the estimates are

$$
\hat\theta^{*(1)},\dots,\hat\theta^{*(B)},\qquad
\hat\theta^{*(b)}=T(X_1^{*(b)},\dots,X_n^{*(b)}).
$$

The asterisk denotes a bootstrap quantity. The spread of these estimates describes the statistic's variability under the empirical model, and their quantiles are used to construct intervals.

For example, the original sample $(1,4)$ has mean $2.5$. There are four equally likely ordered resamples:

| Bootstrap sample | Mean | Probability |
| :--- | :--- | :--- |
| $(1,1)$ | $1$ | $1/4$ |
| $(1,4)$ | $2.5$ | $1/4$ |
| $(4,1)$ | $2.5$ | $1/4$ |
| $(4,4)$ | $4$ | $1/4$ |

Thus, the bootstrap mean takes values $1$, $2.5$, and $4$ with probabilities $1/4$, $1/2$, and $1/4$. This example illustrates the mechanics; two observations are not enough to rely on a faithful approximation of the unknown population distribution.

For a sample of size $n$, there are $n^n$ ordered sequences of original indices. Exhaustive enumeration quickly becomes impractical, so random resampling and Monte Carlo approximation are usually used instead.

It is important to distinguish **$n$ from $B$**. Increasing $B$ makes the computation of the bootstrap distribution more accurate. Increasing $n$ adds information about the population. A large number of repetitions does not compensate for a lack of original data.

## From the Sampling Distribution to a Confidence Interval

A confidence interval is a rule for constructing random endpoints $L(X)$ and $U(X)$. A nominal level of $1-\alpha$ corresponds to the target coverage

$$
P_F\bigl(L(X)\le\theta\le U(X)\bigr)\approx1-\alpha.
$$

The probability refers to repeated original samples. Once a particular interval has been calculated, the frequentist interpretation does not assign a probability of $95\%$ to the fixed parameter lying inside it.

The proportion of bootstrap replicates between the chosen quantiles does not, by itself, establish correct coverage. The bootstrap must accurately approximate the relevant distribution of the statistic or its estimation error.

### The Percentile Interval

Let $q_\gamma^*$ denote the sample quantile at probability level $\gamma$ calculated from the $B$ bootstrap estimates. The percentile interval, also known as Efron's interval, is

$$
\left[q_{\alpha/2}^*,\ q_{1-\alpha/2}^*\right].
$$

For a nominal level of $95\%$, the quantiles are $0.025$ and $0.975$. This is a simple construction based directly on the distribution of bootstrap estimates, but its actual coverage can differ from the stated level, especially in small samples.

Estimator bias, skewness of its sampling distribution, and coverage error are different properties. For example, for the mean, conditional on the original data, $E^*[\bar X^*]=\bar X$. The bootstrap distribution's dependence on the original sample therefore does not automatically mean that it is “biased.”

### The Basic Interval

Rather than approximating the distribution of the estimator itself, we can approximate the distribution of its error:

$$
\hat\theta-\theta
\quad\longleftrightarrow\quad
\hat\theta^*-\hat\theta.
$$

Under the empirical model, $\hat\theta$ takes the role of the unknown $\theta$, while $\hat\theta^*$ takes the role of an estimate calculated from a new sample.

Let $r_\gamma^*$ be the quantile at probability level $\gamma$ of the deviations $\hat\theta^{*(b)}-\hat\theta$. If these deviations accurately approximate the distribution of the estimation error, then

$$
P_F\left(
r_{\alpha/2}^*\le\hat\theta-\theta\le r_{1-\alpha/2}^*
\right)\approx1-\alpha.
$$

Inverting the inequality with respect to $\theta$ gives the **basic interval**, also called the reverse percentile interval or Hall's interval:

$$
\left[
\hat\theta-r_{1-\alpha/2}^*,\quad
\hat\theta-r_{\alpha/2}^*
\right]=\left[
2\hat\theta-q_{1-\alpha/2}^*,\quad
2\hat\theta-q_{\alpha/2}^*
\right].
$$

The upper error quantile is subtracted to obtain the lower endpoint, and the lower quantile to obtain the upper endpoint. This reflection accounts for the direction of the error when the inequality is inverted. It does not guarantee the removal of bias or improved coverage for every dataset.

### The Studentized Interval

The variability of an estimator may depend on unknown parameters. Studentization accounts for this scale by dividing the centered deviation by an estimate of its standard error.

Both the parameter estimate and its standard error are calculated for each bootstrap sample:

$$
t^{*(b)}
=\frac{\hat\theta^{*(b)}-\hat\theta}
{\widehat{\mathrm{se}}^{*(b)}}.
$$

If $t_\gamma^*$ is the quantile of these values, and $\widehat{\mathrm{se}}$ is the standard error estimated from the original data, the **bootstrap-t interval** is

$$
\left[
\hat\theta-t_{1-\alpha/2}^*\widehat{\mathrm{se}},\quad
\hat\theta-t_{\alpha/2}^*\widehat{\mathrm{se}}
\right].
$$

For the mean, the standard error is usually estimated by $s/\sqrt n$, and within each replicate by $s^*/\sqrt n$. For a more complex statistic, an inner bootstrap may be needed. If a replicate's standard error is zero or unstable, the procedure requires a separate solution; silently discarding such replicates changes the distribution being calculated.

The symmetric version uses the quantile $c_{1-\alpha}^*$ of the absolute values $\lvert t^{*(b)}\rvert$ to construct

$$
\left[
\hat\theta-c_{1-\alpha}^*\widehat{\mathrm{se}},\quad
\hat\theta+c_{1-\alpha}^*\widehat{\mathrm{se}}
\right].
$$

Under regularity conditions, studentization can improve the order of coverage accuracy: the limiting distribution of the normalized quantity no longer depends on the unknown scale. This requires suitable properties of the estimator, the underlying distribution, and the standard-error estimate. Bootstrap-t is not universally superior in every finite sample.

[Compare percentile, basic, and bootstrap-t intervals](/visualizations/bootstrap-intervals/). Switch methods on the same data and resamples to see how each uses its quantiles and standard errors.

## Hypothesis Testing

Hypothesis testing requires approximating the distribution of the test statistic **under the null hypothesis**. Ordinary resampling from the original data does not automatically achieve this: the empirical distribution reflects the observed effect.

For example, for a one-sample test of $H_0:\mu=\mu_0$, one can, under suitable conditions, use centered data

$$
X_i^{(0)}=X_i-\bar X+\mu_0
$$

and resample from them. The empirical mean of this model is $\mu_0$. The chosen test statistic is calculated for each replicate, and the observed result is compared with its approximate null distribution.

Another approach is to invert an appropriate confidence interval: a two-sided hypothesis about a parameter value is rejected if that value is outside the corresponding interval. The test's error control depends on the coverage of the interval procedure.

## Matching the Resampling Scheme to the Data

The ordinary bootstrap of individual observations is designed for i.i.d. data. For other data structures, the resampling unit must be adjusted.

| Data structure | Resampling approach |
| :--- | :--- |
| Independent, identically distributed observations | Individual observations |
| Independent pairs of before-and-after measurements | Entire pairs |
| Time series | Blocks of consecutive observations, with a justified choice of block length |
| Regression with i.i.d. rows $(X_i,Y_i)$ | Entire rows, using the pairs bootstrap |

Resampling entire rows preserves the relationship between predictors and the response in regression. Resampling the $X$ and $Y$ columns independently would destroy that relationship.

The residual bootstrap uses a different setup: the $X$ values are held fixed, and resampled residuals are added to the model's fitted values. The simple version relies on a correctly specified mean model and identically distributed errors independent of $X$. A wild bootstrap may be appropriate for heteroscedasticity, and a suitable block scheme for temporal dependence; each requires its own assumptions.

## When the Approximation Becomes Unreliable

[Explore actual bootstrap interval coverage](/visualizations/bootstrap-coverage/). Vary the population, original sample size n, number of bootstrap replicates B, and method. Repeated original samples reveal coverage with Monte Carlo uncertainty.

The bootstrap does not eliminate systematic selection or measurement error. If part of the population is absent from the data, repeated resampling will not recover the missing information.

In small samples, the empirical distribution may poorly represent the tails and other important features of the population. The resulting interval can sometimes be too narrow, but there is no universal ratio between its width and that of an analytical interval. Procedures should be compared using actual coverage and interval length, and the analytical method also requires its own assumptions to hold.

The properties of the statistic matter as well. For the ordinary bootstrap of the mean, i.i.d. observations with finite, nonzero variance are sufficient. For the median and a fixed quantile, a positive, continuous density near the target value is typically required.

A high fixed quantile, such as the $99$th percentile, is therefore not automatically beyond the bootstrap's reach. With enough data and the required regularity conditions, the approximation can be consistent. But with few observations in the tail, its accuracy can be poor.

The sample maximum, or a quantile whose probability level approaches one as $n$ grows, is a different case. A bootstrap sample contains no values outside the observed range, and for such extreme statistics the ordinary scheme may fail to reproduce the required error distribution.

## How Many Original Observations Appear in a Resample

The number of distinct original indices in a bootstrap sample can be smaller than its size $n$. The probability of not selecting a particular original index in one draw is $1-1/n$, and over all $n$ independent draws it is

$$
p_{\mathrm{OOB}}=\left(1-\frac1n\right)^n.
$$

By linearity of expectation, the expected numbers of omitted observations and observations included at least once are

$$
E[N_{\mathrm{OOB}}]=n\left(1-\frac1n\right)^n,
\qquad
E[N_{\mathrm{included}}]
=n\left[1-\left(1-\frac1n\right)^n\right].
$$

For large $n$, the expected fractions approach $e^{-1}\approx36.8\%$ and $1-e^{-1}\approx63.2\%$. For $n=100$, the exact formulas give approximately $36.603$ omitted observations and $63.397$ included observations. These counts are random in any particular resample; the distinction is between original indices, even when some observed values are identical.

Observations omitted from a resample are called **out-of-bag**, or OOB. They can be used to evaluate a model trained on the corresponding bootstrap sample, provided they were not used in its training. The mere presence of OOB observations does not prevent overfitting. In bagging and random forests, bootstrapping is combined with prediction averaging; OOB evaluation and reducing the ensemble's variability are different properties.

## References

- [Efron B. Bootstrap Methods: Another Look at the Jackknife. The Annals of Statistics, 1979](https://doi.org/10.1214/aos/1176344552).
- [SciPy: bootstrap — percentile, basic, and BCa intervals](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html).
