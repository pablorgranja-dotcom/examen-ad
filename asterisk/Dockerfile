FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && \
    apt-get install -y asterisk && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

COPY pjsip.conf /etc/asterisk/pjsip.conf
COPY extensions.conf /etc/asterisk/extensions.conf
COPY rtp.conf /etc/asterisk/rtp.conf

RUN chown -R asterisk:asterisk /etc/asterisk

EXPOSE 5060/udp
EXPOSE 10000-10099/udp

CMD ["asterisk", "-f", "-vvv", "-U", "asterisk", "-G", "asterisk"]
