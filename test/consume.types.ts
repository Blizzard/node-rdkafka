import { KafkaConsumer, Message } from '../index';

declare const consumer: KafkaConsumer;

consumer.consume((err, message) => {
  const single: Message = message;
});

consumer.consume(2, (err, messages) => {
  const batch: Message[] = messages;
});
