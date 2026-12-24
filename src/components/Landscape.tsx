import Image from "next/image";
import { useId } from "react";
import RangeMark from "./RangeMark";
import styles from "./landscape.module.css";

// All stretches start and finish on the same meridian. The bends scale with
// each section (including when a reader expands one of the questions).
const stretches = {
  valley: "M50 0 C50 54 82 110 55 182 Q40 221 50 250 C68 305 13 324 38 438 S85 547 52 679 C41 722 15 749 33 814 S50 921 50 1000",
  pass: "M50 0 C50 110 8 139 50 250 S96 403 59 456 S12 564 45 683 S50 898 50 1000",
  river: "M50 0 C50 74 85 170 50 250 S23 344 64 478 Q88 545 47 660 T32 809 Q50 882 50 1000",
  end: "M50 0 C50 94 16 177 50 250",
};

export function Road({ bend }: { bend: keyof typeof stretches }) {
  return (
    <div className={styles.road} aria-hidden="true" data-bend={bend}>
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" fill="none">
        <path d={stretches[bend]} vectorEffect="non-scaling-stroke" />
        <path className={styles.lit} d={stretches[bend]} vectorEffect="non-scaling-stroke" />
      </svg>
      <span className={styles.stop} />
    </div>
  );
}

// The first break is fog rolling into the valley. The other two are silhouettes
// on the near and far sides of the pass.
export function Ridgeline({ horizon }: { horizon: "mist" | "pine" | "dusk" }) {
  const id = useId();
  if (horizon === "mist") {
    return (
      <svg aria-hidden="true" viewBox="0 0 1500 150" preserveAspectRatio="none" className={styles.ridge} data-horizon={horizon}>
        <path fill="currentColor" opacity=".08" d="M0 80 Q140 40 327 67 T640 76 C802 50 854 71 1029 58 S1380 33 1500 52V151H0Z" />
        <path fill="currentColor" opacity=".16" d="M0 55 Q140 56 267 79 T560 92 Q854 55 1076 80 T1500 54V151H0Z" />
        <path fill="currentColor" d="M0 68 C159 62 318 118 526 115 S809 69 1073 86 S1369 120 1500 93V151H0Z" />
        <path fill="none" stroke="#c38c61" strokeWidth="1.2" d="M0 66 C159 61 318 115 526 111 S809 78 1073 88 S1369 111 1500 83" />
      </svg>
    );
  }
  const fir = `fir-${id}`;
  const grove = `grove-${id}`;
  return (
    <svg aria-hidden="true" viewBox="0 0 1500 150" preserveAspectRatio="none" className={styles.ridge} data-horizon={horizon}>
      <defs>
        <path id={fir} d="M0 0 -2 13 -1 12 -4 21 -2 20 -5 28 -2 26 -7 37 -3 35 -8 44 -5 43 -10 52 -5 49 -9 56 -2 54 -2 62 2 62 2 54 8 57 5 51 10 53 5 43 8 44 4 36 7 37 3 28 5 29 2 20 4 21 1 11 2 13 Z" />
        <g id={grove}>
          <use href={`#${fir}`} transform="translate(0 -22) scale(.38)" />
          <use href={`#${fir}`} transform="translate(6 -31) scale(.57)" />
          <use href={`#${fir}`} transform="translate(14 -50) scale(.9)" />
          <use href={`#${fir}`} transform="translate(22 -18) scale(.38)" />
          <use href={`#${fir}`} transform="translate(28 -26) scale(.52)" />
          <use href={`#${fir}`} transform="translate(37 -38) scale(.72)" />
          <use href={`#${fir}`} transform="translate(45 -22) scale(.5)" />
          <use href={`#${fir}`} transform="translate(51 -15) scale(.4)" />
        </g>
      </defs>
      {horizon === "dusk" ? (
        <>
          <circle cx="784" cy="58" r="42" fill="#eda26c" />
          <path d="M696 51h80m-40 5h48m10-25h68m-117 10h12" stroke="var(--mist)" strokeWidth="2" />
          <path fill="#b8c8cb" d="M0 50 216 72 306 48 355 52 411 36 436 31 451 34 486 20 496 21 509 10 524 19 542 22 573 41 591 36 623 49 640 48 707 72 735 69 789 80 832 55 854 60 888 53 899 55 936 44 1053 66 1122 61 1166 69 1209 47 1235 52 1289 45 1500 78V151H0Z" />
          <path fill="var(--mist)" opacity=".7" d="M447 44 509 10 495 30 501 28 471 54 482 37 458 52 465 39ZM514 15 530 32 527 32 546 52 532 44 538 55 518 34 522 37ZM502 42 509 29 514 34 510 33Z" />
        </>
      ) : (
        <path fill="currentColor" opacity=".15" d="M0 57 85 72 160 64 186 52 208 54 240 42 257 45 279 32 306 42 325 39 381 57 436 62 505 82 560 73 582 75 610 63 697 75 777 66 802 70 863 53 883 54 945 38 964 41 993 28 1007 30 1024 19 1035 24 1044 23 1079 44 1095 42 1116 49 1160 47 1198 64 1252 70 1295 65 1350 81 1500 56V151H0Z" />
      )}
      <path fill="currentColor" opacity=".29" d="M0 70 68 55 110 56 187 76 237 81 286 92 384 76 419 82 500 93 546 97 648 83 688 86 774 72 865 83 904 78 978 82 1014 73 1068 80 1108 74 1157 76 1196 65 1212 64 1232 54 1260 57 1342 39 1365 42 1385 37 1420 52 1468 54 1500 70V151H0Z" />
      <g fill="currentColor">
        <path d="M0 58 Q68 61 100 73 L154 82 215 98 242 99 318 112 377 108 470 110 566 117 628 112 683 115 790 125 825 123 896 128 955 126 1066 113 1104 116 1197 99 1240 103 1349 84 1384 84 1438 71 1500 68V151H0Z" />
        {horizon === "dusk" && (
          <>
            <use href={`#${grove}`} transform="translate(211 98) scale(.7)" />
            <use href={`#${grove}`} transform="translate(275 106) scale(-.48 .48)" />
            <use href={`#${grove}`} transform="translate(292 110) scale(.35)" />
            <use href={`#${fir}`} transform="translate(1199 73) scale(.46)" />
            <use href={`#${grove}`} transform="translate(1228 102) scale(.62)" />
            <use href={`#${grove}`} transform="translate(1279 96) scale(-.23 .23)" />
          </>
        )}
        <use href={`#${grove}`} transform="translate(5 60) scale(1.05)" />
        <use href={`#${grove}`} transform="translate(62 66) rotate(7) scale(.6)" />
        <use href={`#${grove}`} transform="translate(102 74) scale(-.34 .34)" />
        <use href={`#${fir}`} transform="translate(135 59) scale(.39)" />
        <use href={`#${grove}`} transform="translate(144 82) rotate(7) scale(.28)" />
        <use href={`#${grove}`} transform="translate(1304 92) rotate(-6) scale(.27)" />
        <use href={`#${grove}`} transform="translate(1342 86) scale(-.38 .38)" />
        <use href={`#${fir}`} transform="translate(1374 55) scale(.52)" />
        <use href={`#${grove}`} transform="translate(1411 79) scale(-.45 .45)" />
        <use href={`#${grove}`} transform="translate(1403 81) rotate(-7) scale(.85)" />
        <use href={`#${grove}`} transform="translate(1500 68) scale(-1.16 1.16)" />
      </g>
    </svg>
  );
}

export function Montana() {
  return (
    <svg viewBox="0 0 114 65" width="70" height="40" fill="none" aria-hidden="true">
      <path d="M4 2 Q55 10 111 9 L110 61 Q71 61 44 58 L42 55 40 58 33 57 30 58 26 56 22 57 22 54 19 48 17 46 16 42 12 43 13 39 15 35 16 31 14 31 11 27 8 24 8 20 5 18 4 12 2 11Z" fill="currentColor" fillOpacity=".055" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="20" cy="32" r="7" fill="currentColor" opacity=".17" />
      <circle cx="20" cy="32" r="3.6" fill="currentColor" />
    </svg>
  );
}

export function RangeLabel({ children }: { children: React.ReactNode }) {
  return <p className={styles.label}><RangeMark />{children}</p>;
}

export function MountainSky() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <Image
        src="/images/true-path-mountain-road.webp"
        alt=""
        fill
        loading="eager"
        sizes="(max-width: 700px) 160vw, 100vw"
        fetchPriority="high"
      />
    </div>
  );
}

export function MountainHeading({ label, title, children }: {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className={`stretch ${styles.heading}`}>
      <MountainSky />
      <Road bend="pass" />
      <RangeLabel>{label}</RangeLabel>
      <h1>{title}</h1>
      {children && <div className={styles.intro}>{children}</div>}
      <Ridgeline horizon="mist" />
    </section>
  );
}
